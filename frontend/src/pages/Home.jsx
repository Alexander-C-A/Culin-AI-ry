import { useEffect } from "react";

function Home({ onStart, onVolver }) {
  useEffect(() => { document.body.style.margin = "0"; document.body.style.padding = "0"; }, []);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerOverlay}></div>
        <div style={styles.headerContent}>
          <h1>👨‍🍳 Chef IA</h1>
          <p>Tu asistente inteligente en la cocina</p>
        </div>
      </header>
      <main style={styles.main}>
        <h2>¿Qué puedes hacer aquí?</h2>
        <ul style={styles.list}>
          <li>🍲 Buscar recetas paso a paso</li>
          <li>🥦 Consultar ingredientes y cantidades</li>
          <li>⏱️ Ajustar recetas según el tiempo disponible</li>
          <li>🥗 Pedir opciones saludables o dietéticas</li>
          <li>🔥 Recibir tips de chef profesional</li>
        </ul>
        <button style={styles.button} onClick={onStart}>🍳 Ir a la cocina</button>
        <button style={{ ...styles.button, marginTop: "1.5rem", background: "#e76f51" }} onClick={onVolver}>📤 Salida</button>
      </main>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", backgroundColor: "#fef6f0", display: "flex", flexDirection: "column" },
  header: { position: "relative", backgroundImage: "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092')", backgroundSize: "cover", backgroundPosition: "center", padding: "3rem 2rem", color: "#fff" },
  headerOverlay: { position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.55)" },
  headerContent: { position: "relative", maxWidth: "600px", margin: "0 auto", textAlign: "center", textShadow: "0 3px 8px rgba(0,0,0,0.8)" },
  main: { padding: "2.5rem", maxWidth: "600px", margin: "0 auto", textAlign: "center" },
  list: { listStyle: "none", padding: 0, margin: "2rem 0", textAlign: "left", fontSize: "1.05rem", lineHeight: "2" },
  button: { padding: "0.9rem 2rem", background: "#264653", color: "#fff", border: "none", borderRadius: "10px", fontSize: "1.05rem", cursor: "pointer", fontWeight: "bold" },
};

export default Home;
