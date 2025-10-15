import React, { useState } from "react";
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";
import "./Dashboard.css";

function DashboardMedecin({ userName }) {
  const [activeTab, setActiveTab] = useState("accueil");

  // 🔹 Données du graphique
  const consultationsData = [
    { name: "Terminées", value: 2 },
    { name: "En attente", value: 3 },
    { name: "Annulées", value: 0 },
  ];

  // 🔹 Couleurs du graphique
  const COLORS = ["#10b981", "#1537faff", "#ef4444"]; // vert, bleu, rouge

  const renderContent = () => {
    switch (activeTab) {
      case "accueil":
        return (
          <div>
            <h2>Bienvenue Dr. {userName || "Sow"}</h2>
            <p>Résumé de vos consultations et patients récents.</p>

            {/* Section du graphique */}
            <div className="section">
              <h3>Statistiques de consultations</h3>
              <PieChart width={300} height={250}>
                <Pie
                  data={consultationsData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label
                >
                  {consultationsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </div>

            {/* Section des consultations récentes */}
            <div className="section">
              <h3>Consultations récentes</h3>
              <ul>
                <li>📅 15 Nov 2025 - Mariata Ly (En attente)</li>
                <li>📅 25 Oct 2025 - Abdou Diop (Terminé)</li>
              </ul>
            </div>

            {/* Section des patients suivis */}
            <div className="section">
              <h3>Patients suivis</h3>
              <ul>
                <li>👩‍🦰 Mariata Ly</li>
                <li>👨‍🦱 Abdou Diop</li>
                <li>👩 Aby Faye</li>
              </ul>
            </div>
          </div>
        );

      case "patients":
        return (
          <div>
            <h2>Mes Patients</h2>
            <ul>
              <li>👩 Mariata Ly - Dernière visite : 10 Oct 2025</li>
              <li>👨 Abdou Diop - Dernière visite : 09 Oct 2025</li>
              <li>👩 Aby Faye - Dernière visite : 07 Oct 2025</li>
            </ul>
          </div>
        );

      case "consultations":
        return (
          <div>
            <h2>Consultations</h2>
            <ul>
              <li>📅 30 Oct 2025 -Bineta Ba (En cours)</li>
              <li>📅 15 Oct 2025 - Kine Ndiaye (Terminée)</li>
            </ul>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container dashboard-medecin">
      {/* Sidebar */}
      <aside className="sidebar">
        <h1>Gestion Médecin</h1>
        <ul>
          <li onClick={() => setActiveTab("accueil")}>Accueil</li>
          <li onClick={() => setActiveTab("patients")}>Mes Patients</li>
          <li onClick={() => setActiveTab("consultations")}>Consultations</li>
        </ul>
      </aside>

      {/* Contenu principal */}
      <main className="dashboard-content">{renderContent()}</main>
    </div>
  );
}

export default DashboardMedecin;