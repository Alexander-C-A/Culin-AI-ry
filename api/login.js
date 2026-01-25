import { createClient } from "@supabase/supabase-js";

// Inicializa Supabase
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
      .select("serial, usuario")
      .eq("usuario", usuario)
      .eq("contrasena", contrasena)
      .single();

    if (error || !data) return res.status(401).json({ error: "Usuario o contraseña incorrectos" });

    return res.status(200).json({ success: true, usuario: data });
  } catch (err) {
    console.error("❌ Error en /api/login:", err);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}
