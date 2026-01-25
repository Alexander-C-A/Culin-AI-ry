import { useState, useEffect } from "react";

function Login({ onLogin }) {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [modoRegistro, setModoRegistro] = useState(false);
  const [error, setError] = useState(""); // ⭐ nuevo estado

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, []);

  const handleLoginClick = async () => {
    if (!usuario || !contrasena) {
      setError("⚠️ Ingresa usuario y contraseña");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, contrasena }),
      });

      const data = await res.json();

      if (res.ok) {
        setError("");
        onLogin();
      } else {
        setError(data.error || "Usuario o contraseña incorrectos");
      }
    } catch (err) {
      setError("❌ Error al conectar con el servidor");
      console.error(err);
    }
  };

  const handleRegistroClick = async () => {
    if (!usuario || !contrasena) {
      setError("⚠️ Completa todos los campos");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, contrasena }),
      });

      const data = await res.json();

      if (res.ok) {
        setError("");
        setModoRegistro(false);
        setUsuario("");
        setContrasena("");
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("❌ Error al conectar con el servidor");
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>
      <div style={styles.card}>
        <h1 style={styles.title}>👨‍🍳 Chef IA</h1>
        <p style={styles.subtitle}>
          {modoRegistro
            ? "Regístrate para acceder a tu cocina"
            : "Tu asistente inteligente en la cocina"}
        </p>

        <input
          style={styles.input}
          placeholder="👤 Usuario"
          value={usuario}
          onChange={(e) => {
            setUsuario(e.target.value);
            setError(""); // ⭐ limpia error al escribir
          }}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="🔒 Contraseña"
          value={contrasena}
          onChange={(e) => {
            setContrasena(e.target.value);
            setError(""); // ⭐ limpia error al escribir
          }}
        />

        {/* ⭐ mensaje de error debajo de los inputs */}
        {error && <p style={styles.error}>{error}</p>}

        {modoRegistro ? (
          <>
            <button style={styles.button} onClick={handleRegistroClick}>
              📝 Registrarse
            </button>
            <p
              style={styles.link}
              onClick={() => {
                setModoRegistro(false);
                setError("");
              }}
            >
              ¿Ya tienes cuenta? Entrar
            </p>
          </>
        ) : (
          <>
            <button style={styles.button} onClick={handleLoginClick}>
              🍲 Entrar a la cocina
            </button>
            <p
              style={styles.link}
              onClick={() => {
                setModoRegistro(true);
                setError("");
              }}
            >
              ¿No tienes cuenta? Regístrate
            </p>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    overflow: "hidden",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  card: {
    position: "relative",
    background: "#fff",
    padding: "2.5rem",
    borderRadius: "18px",
    width: "330px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.35)",
    textAlign: "center",
  },
  title: { fontSize: "2rem", marginBottom: "0.3rem" },
  subtitle: { marginBottom: "1.5rem", color: "#555" },
  input: {
    width: "100%",
    padding: "0.75rem",
    marginBottom: "1rem",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "1rem",
  },
  error: {
    color: "#e63946",
    fontSize: "0.9rem",
    marginBottom: "1rem",
    fontWeight: "bold",
  },
  button: {
    width: "100%",
    padding: "0.8rem",
    background: "#e76f51",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "1rem",
    cursor: "pointer",
    fontWeight: "bold",
  },
  link: {
    marginTop: "1rem",
    cursor: "pointer",
    color: "#e76f51",
  },
};

export default Login;
