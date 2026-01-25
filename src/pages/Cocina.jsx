import { useState, useEffect } from "react";

function Cocina({ onStart, onVolver }) {
  const [pregunta, setPregunta] = useState("");
  const [respuesta, setRespuesta] = useState("");
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.backgroundColor = "#fafafa";
  }, []);

  const handlePregunta = async () => {
    if (!pregunta.trim()) return;

    setCargando(true);
    setRespuesta("");

    try {
      const res = await fetch("/api/chefs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pregunta }),
      });

      const data = await res.json();

      // ⛔ Error del backend (500, 404, etc.)
      if (!res.ok) {
        console.error("❌ Error backend:", data);
        setRespuesta(
          `❌ Error del servidor:\n${data.error || "Error desconocido"}`
        );
        return;
      }

      // ⛔ Respuesta vacía
      if (!data.respuesta) {
        setRespuesta("❌ El chef no respondió nada 😕");
        return;
      }

      // ✅ Todo bien
      setRespuesta(data.respuesta);

    } catch (error) {
      console.error("❌ Error de red:", error);
      setRespuesta("❌ Error de conexión con el servidor");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>🍳 Cocina IA</h1>
        <p>Pregunta, cocina y aprende con tu chef virtual</p>
      </header>

      <main style={styles.main}>
        <textarea
          value={pregunta}
          onChange={(e) => setPregunta(e.target.value)}
          placeholder="Ej. ¿Cómo preparo pasta al dente?"
          rows={4}
          style={styles.textarea}
        />

        <button
          style={styles.button}
          onClick={handlePregunta}
          disabled={cargando}
        >
          {cargando ? "👨‍🍳 Cocinando..." : "🥘 Preguntar al Chef"}
        </button>

        {respuesta && (
          <div style={styles.respuesta}>
            <h3>📋 Respuesta del Chef</h3>
            <pre style={styles.pre}>{respuesta}</pre>
          </div>
        )}

        <button
          style={{ ...styles.button, marginTop: "1rem", background: "#e76f51" }}
          onClick={onVolver}
        >
          ⬅️ Volver
        </button>
      </main>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    background: "#e76f51",
    color: "#fff",
    padding: "1.5rem",
    textAlign: "center",
  },
  main: {
    flex: 1,
    padding: "2rem",
    maxWidth: "800px",
    margin: "0 auto",
    width: "100%",
  },
  textarea: {
    width: "100%",
    padding: "1rem",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    marginBottom: "1rem",
    resize: "vertical",
  },
  button: {
    padding: "0.9rem 1.5rem",
    background: "#264653",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold",
  },
  respuesta: {
    marginTop: "2rem",
    background: "#fff3e0",
    padding: "1rem",
    borderRadius: "10px",
    boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
  },
  pre: {
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
};

export default Cocina;
