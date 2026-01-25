import { useState } from "react";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Cocina from "./pages/Cocina";

function App() {
  const [page, setPage] = useState("login");

  const irAHome = () => setPage("home");
  const irACocina = () => setPage("cocina");
  const volverLogin = () => setPage("login");

  return (
    <>
      {page === "login" && <Login onLogin={irAHome} />}
      {page === "home" && <Home onStart={irACocina} onVolver={volverLogin} />}
      {page === "cocina" && <Cocina onVolver={irAHome} />}
    </>
  );
}

export default App;
