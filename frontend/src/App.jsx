// import { useState } from "react";
// import Login from "./pages/Login";
// import Home from "./pages/Home";
// import Cocina from "./pages/Cocina";

// function App() {
//   const [page, setPage] = useState("login");
//   const [usuario, setUsuario] = useState(null); // Estado para usuario logueado

//   // Funciones para navegar
//   const irAHome = (usuarioData) => {
//     setUsuario(usuarioData); // guarda info del usuario
//     setPage("home");
//   };

//   const irACocina = () => setPage("cocina");

//   const volverLogin = () => {
//     setUsuario(null);
//     setPage("login");
//   };

//   return (
//     <>
//       {page === "login" && <Login onLogin={irAHome} />}
//       {page === "home" && <Home onStart={irACocina} onVolver={volverLogin} usuario={usuario} />}
//       {page === "cocina" && <Cocina onVolver={irACocina} />}
//     </>
//   );
// }

// export default App;
// frontend/src/App.jsx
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
