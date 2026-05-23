import { useState } from "react";
import ComponentePrincipal from "./components/Consulta";
import Login from "./components/Login";
import "./App.css";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("bibliotecaUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function handleLogin({ token, user }) {
    localStorage.setItem("bibliotecaToken", token);
    localStorage.setItem("bibliotecaUser", JSON.stringify(user));
    setUser(user);
  }

  function handleLogout() {
    localStorage.removeItem("bibliotecaToken");
    localStorage.removeItem("bibliotecaUser");
    setUser(null);
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="container mt-4">
      <div className="app-topbar">
        <div>
          <p className="session-label">Sesion iniciada como {user.name}</p>
          <h1 className="app-title">Biblioteca</h1>
        </div>

        <button type="button" className="logout-button" onClick={handleLogout}>
          Cerrar sesion
        </button>
      </div>

      <ComponentePrincipal />
    </div>
  );
}

export default App;
