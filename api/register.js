import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

export default async function handler(req, res) {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Método no permitido" });

  const { usuario, contrasena } = req.body;
  if (!usuario || !contrasena) return res.status(400).json({ error: "Faltan datos" });

  try {
    const { data, error } = await supabase
      .from("usuarios")
      .insert([{ usuario, contrasena }])
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });

    return res.status(201).json({ success: true, usuario: data });
  } catch (err) {
    console.error("❌ Error en /api/register:", err);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}
