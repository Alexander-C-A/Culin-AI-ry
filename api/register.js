import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  ssl: { rejectUnauthorized: false },
});

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Método no permitido" });

  const { usuario, contrasena } = req.body;

  if (!usuario || !contrasena)
    return res.status(400).json({ error: "Datos incompletos" });

  try {
    await pool.query(
      "INSERT INTO usuarios(usuario, contrasena) VALUES($1,$2)",
      [usuario, contrasena]
    );

    res.status(201).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al registrar" });
  }
}
