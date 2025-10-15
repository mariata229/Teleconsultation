import React, { useState } from "react";
import "./Dashboard.css";

function DashboardPatient({ userName }) {
  const [activeTab, setActiveTab] = useState("accueil");

  // Exemple de données (tu pourras remplacer par tes données réelles)
  const rendezVous = [
    { date: "12 Nov 2025", heure: "14:00", medecin: "Dr. Ndiaye", specialite: "Cardiologie", statut: "Confirmé" },
    { date: "15 Nov 2025", heure: "10:00", medecin: "Dr. Sow", specialite: "Dermatologie", statut: "En attente" },
  ];

  const ordonnances = [
    { date: "10 Oct 2025", medicament: "Antibiotiques", medecin: "Dr. Sow" },
    { date: "05 Oct 2025", medicament: "Vitamines", medecin: "Dr. Ndiaye" },
  ];

  const notifications = [
    { message: "Votre rendez-vous du 15 Nov est en attente", type: "info" },
    { message: "Nouvelle ordonnance disponible", type: "success" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "accueil":
        return (
          <div>
            <h2>Bienvenue {userName || "Mariata Ly"}</h2>
            <p>Suivez vos rendez-vous, vos ordonnances et vos notifications.</p>

            {/* Prochains rendez-vous */}
            <div className="section">
              <h3>Mes Rendez-vous à venir</h3>
              <ul>
                {rendezVous.map((rv, idx) => (
                  <li key={idx}>
                    📅 {rv.date} - {rv.heure} - {rv.medecin} ({rv.specialite})<br />
                    📞 Appel vidéo <br /> 💬 Envoyer un SMS
                  </li>
                ))}
              </ul>
            </div>

            {/* Ordonnances */}
            <div className="section">
              <h3>Ordonnances récentes</h3>
              <ul>
                {ordonnances.map((ord, idx) => (
                  <li key={idx}>💊 {ord.date} - {ord.medicament} ({ord.medecin})</li>
                ))}
              </ul>
            </div>

            {/* Notifications */}
            <div className="section">
              <h3>Notifications</h3>
              <ul>
                {notifications.map((note, idx) => (
                  <li key={idx} className={`notification ${note.type}`}>
                    🔔 {note.message}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case "rendezvous":
        return (
          <div>
            <h2>Mes Rendez-vous</h2>
            <table className="rendezvous-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Heure</th>
                  <th>Médecin</th>
                  <th>Spécialité</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {rendezVous.map((rv, idx) => (
                  <tr key={idx}>
                    <td>{rv.date}</td>
                    <td>{rv.heure}</td>
                    <td>{rv.medecin}</td>
                    <td>{rv.specialite}</td>
                    <td>{rv.statut}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case "historique":
        return (
          <div>
            <h2>Historique des consultations</h2>
            <ul>
              {rendezVous.map((rv, idx) => (
                <li key={idx}>✅ {rv.date} - {rv.medecin} ({rv.specialite})</li>
              ))}
            </ul>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container dashboard-patient">
      {/* Barre latérale */}
      <aside className="sidebar">
        <h1>Gestion Patient</h1>
        <ul>
          <li onClick={() => setActiveTab("accueil")}>Accueil</li>
          <li onClick={() => setActiveTab("rendezvous")}>Mes Rendez-vous</li>
          <li onClick={() => setActiveTab("historique")}>Historique</li>
        </ul>
      </aside>

      {/* Contenu principal */}
      <main className="dashboard-content">{renderContent()}</main>
    </div>
  );
}

export default DashboardPatient;
