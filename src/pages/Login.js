import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Ici on devrait appeler l'API pour vérifier email/mot de passe
    // Exemple : si email = admin@demo.com -> rôle admin
    if(email === "admin@demo.com") {
      navigate("/admin");
    } else if(email === "patient@demo.com") {
      navigate("/patient");
    } else if(email === "medecin@demo.com") {
      navigate("/medecin");
    } else {
      alert("Email ou mot de passe incorrect");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Connexion</h2>
        <input type="email" placeholder="Email" className="mb-4 p-2 border rounded w-full"
               value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Mot de passe" className="mb-4 p-2 border rounded w-full"
               value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded w-full hover:bg-blue-700">
          Se connecter
        </button>
      </form>
    </div>
  );
}
