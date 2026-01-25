import fetch from "node-fetch";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Método no permitido" });

  const { pregunta } = req.body;
  if (!pregunta) return res.status(400).json({ error: "Falta la pregunta" });

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  if (!GEMINI_API_KEY) {
    console.error("❌ GEMINI_API_KEY no está definido");
    return res.status(500).json({ error: "API key de Gemini no configurada" });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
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
    if (!data.candidates?.length) {
      return res.status(500).json({ error: "Respuesta inválida de Gemini" });
    }

    res.json({ respuesta: data.candidates[0].content.parts[0].text });
  } catch (error) {
    console.error("❌ ERROR GEMINI:", error);
    res.status(500).json({ error: "Error al consultar al chef IA" });
  }
}
