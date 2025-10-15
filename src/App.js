// src/App.js
import Login from "./pages/Login";
import Register from "./pages/Register";
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import DashboardPatient from "./pages/DashboardPatient";
import DashboardMedecin from "./pages/DashboardMedecin";
import DashboardAdmin from "./pages/DashboardAdmin";
import Home from "./pages/Home";

export default function App() {
  const [role, setRole] = useState("");

  return (
    <Router>
      <div>
        {/* Barre supérieure visible sauf sur la page d’accueil */}
        {role && (
          <div className="p-4 bg-green-100 flex items-center justify-between border-b">
            <h1 className="text-lg font-bold text-green-700">
              Application de Téléconsultation
            </h1>
            <div>
              <label className="mr-2 font-semibold">Rôle :</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="p-2 border rounded"
              >
                <option value="patient">Patient</option>
                <option value="medecin">Médecin</option>
                <option value="admin">Admin</option>
              </select>
              <Link
                to="/"
                onClick={() => setRole("")}
                className="ml-4 text-green-700 font-semibold hover:underline"
              >
                Accueil
              </Link>
            </div>
          </div>
        )}

        {/* Routes principales */}
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />
          <Route path="/dashboard-patient" element={<DashboardPatient />} />
          <Route path="/dashboard-medecin" element={<DashboardMedecin />} />
          <Route path="/dashboard-admin" element={<DashboardAdmin />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}
