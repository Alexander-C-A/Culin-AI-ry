export default async function handler(req, res) {
  // 🌍 CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  const { pregunta } = req.body;

  if (!pregunta || typeof pregunta !== "string") {
    return res.status(400).json({ error: "Falta la pregunta o es inválida" });
  }

  const API_KEY = process.env.GEMINI_API_KEY;
  if (!API_KEY) {
    return res.status(500).json({ error: "GEMINI_API_KEY no configurada" });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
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

    // 🔴 Error HTTP (401, 403, 404, 429, etc.)
    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Error HTTP Gemini:", response.status, errorText);

      return res.status(500).json({
        error: "Error HTTP al consultar Gemini",
        status: response.status,
        detalle: errorText,
      });
    }

    const data = await response.json();

    // 🔴 Respuesta inesperada del modelo
    if (
      !data.candidates ||
      !data.candidates.length ||
      !data.candidates[0].content?.parts?.length
    ) {
      console.error("❌ Respuesta Gemini inválida:", data);

      return res.status(500).json({
        error: "Formato de respuesta inválido de Gemini",
        detalle: data,
      });
    }

    const texto = data.candidates[0].content.parts[0].text;

    return res.status(200).json({ respuesta: texto });

  } catch (error) {
    console.error("❌ ERROR GEMINI (catch):", error);

    return res.status(500).json({
      error: "Error inesperado al consultar al chef IA",
      detalle: error.message,
    });
  }
}
