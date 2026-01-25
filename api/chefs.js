export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  const { pregunta } = req.body;
  if (!pregunta) {
    return res.status(400).json({ error: "Falta la pregunta" });
  }

  const API_KEY = process.env.GEMINI_API_KEY;
  if (!API_KEY) {
    return res.status(500).json({ error: "Gemini no configurado" });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `
Eres un chef profesional.
Solo respondes preguntas sobre cocina.
Responde SIEMPRE con el formato:

Ingredientes:
- ...

Preparación:
1. ...

Si la pregunta no es sobre comida, rechaza educadamente.

Pregunta: ${pregunta}
                  `,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("❌ Error HTTP Gemini:", response.status, data);
      return res.status(500).json({
        error: "Error HTTP al consultar Gemini",
        detalle: data,
      });
    }

    if (!data.candidates?.length) {
      console.error("❌ Respuesta Gemini inválida:", data);
      return res.status(500).json({ error: "Respuesta inválida de Gemini" });
    }

    return res.status(200).json({
      respuesta: data.candidates[0].content.parts[0].text,
    });

  } catch (error) {
    console.error("❌ ERROR GEMINI:", error);
    return res.status(500).json({ error: "Error al consultar al chef IA" });
  }
}
