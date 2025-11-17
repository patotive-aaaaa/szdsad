import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
// import { FaUser, FaLock } from "react-icons/fa";
import "./Login.css";
import { Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = false;
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Dados de Login:", { username, password });

    // 🔹 ADIÇÃO: verificar usuário salvo no "JSON" (localStorage)
    const usuariosSalvos = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioEncontrado = usuariosSalvos.find(
      (u) => u.username === username && u.password === password
    );

    if (usuarioEncontrado) {
      alert(`Bem-vindo, ${usuarioEncontrado.nome}!`);
      localStorage.setItem("usuarioLogado", JSON.stringify(usuarioEncontrado));
      navigate("/");
    } else {
      alert("Usuário ou senha incorretos!");
    }
  };

  return (    
    <div className="page-wrapper">
      <div className="container">
        <form onSubmit={handleSubmit}>
          <h1>Acesse o sistema</h1>
          <div className="input-field">
            <input
              type="text"
              placeholder="E-mail"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="input-field">
            <input
              type="password"
              placeholder="Senha"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit">Login</button>

          <div className="signup-link">
            <p>
              Não tem uma conta? <Link to="/cadastro"> Registrar</Link>
            </p>
       
          </div>
        </form>
      </div>
    </div>
  );
}


/*Abra sua aplicação no navegador (por exemplo, http://localhost:3000).

Pressione F12 ou Ctrl + Shift + I → isso abre o DevTools.

Vá até a aba “Application” (ou em português: “Aplicativo”).

No menu lateral esquerdo, clique em:

Storage → Local Storage → http://localhost:3000*/