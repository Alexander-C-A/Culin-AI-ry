import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function handler(req, res) {
  // CORS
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

  if (!process.env.GEMINI_API_KEY) {
    console.error("❌ GEMINI_API_KEY no definida");
    return res.status(500).json({ error: "Gemini no configurado" });
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    // ✅ MODELO CORRECTO Y ESTABLE
    const model = genAI.getGenerativeModel({
      model: "gemini-pro",
    });

    const prompt = `
Eres un chef profesional.
Solo respondes preguntas sobre cocina.
Responde SIEMPRE con el formato:

Ingredientes:
- ...

Preparación:
1. ...

Si la pregunta no es sobre comida, rechaza educadamente.

Pregunta: ${pregunta}
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return res.status(200).json({ respuesta: text });

  } catch (error) {
    console.error("❌ ERROR GEMINI:", error);
    return res.status(500).json({ error: "Error al consultar al chef IA" });
  }
}
