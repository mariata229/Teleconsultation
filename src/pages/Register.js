import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("patient");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    // Ici on devrait appeler l'API pour créer un utilisateur
    alert("Compte créé avec succès !");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleRegister} className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Créer un compte</h2>
        <input type="text" placeholder="Nom complet" className="mb-4 p-2 border rounded w-full"
               value={nom} onChange={e => setNom(e.target.value)} />
        <input type="email" placeholder="Email" className="mb-4 p-2 border rounded w-full"
               value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Mot de passe" className="mb-4 p-2 border rounded w-full"
               value={password} onChange={e => setPassword(e.target.value)} />
        <select value={role} onChange={e => setRole(e.target.value)} className="mb-4 p-2 border rounded w-full">
          <option value="patient">Patient</option>
          <option value="medecin">Médecin</option>
        </select>
        <button type="submit" className="bg-green-600 text-white py-2 px-4 rounded w-full hover:bg-green-700">
          S’inscrire
        </button>
      </form>
    </div>
  );
}
