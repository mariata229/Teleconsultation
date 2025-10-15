import React, { useState } from "react";
import "./Dashboard.css";

function DashboardAdmin({ userName }) {
  const [activeTab, setActiveTab] = useState("accueil");
  const [filterRole, setFilterRole] = useState("all"); // "all" | "Patient" | "Médecin" | "Admin"

  const [utilisateurs, setUtilisateurs] = useState([
    { nom: "Mariata Ly", role: "Patient", email: "mariata@gmail.com", emoji: "👩" },
    { nom: "Dr. Sow", role: "Médecin", specialty: "Dermatologie", email: "drsow@gmail.com", emoji: "👨" },
    { nom: "Dr. Ndiaye", role: "Médecin", specialty: "Cardiologie", email: "drndiaye@gmail.com", emoji: "👨" },
    { nom: "Fatou Ndiaye", role: "Admin", email: "fatou@gmail.com", emoji: "👩" },
  ]);

  const [nouvelUtilisateur, setNouvelUtilisateur] = useState({
    nom: "",
    role: "",
    email: "",
    specialty: ""
  });

  const [recherche, setRecherche] = useState("");
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  const stats = {
    patients: utilisateurs.filter(u => u.role === "Patient").length,
    medecins: utilisateurs.filter(u => u.role === "Médecin").length,
    admins: utilisateurs.filter(u => u.role === "Admin").length,
  };

  const ajouterUtilisateur = (e) => {
    e.preventDefault();
    if (!nouvelUtilisateur.nom || !nouvelUtilisateur.role || !nouvelUtilisateur.email) return;

    const emoji =
      nouvelUtilisateur.role.toLowerCase() === "médecin"
        ? "👨"
        : nouvelUtilisateur.role.toLowerCase() === "admin"
        ? "👩"
        : "🧑";

    setUtilisateurs([...utilisateurs, { ...nouvelUtilisateur, emoji }]);
    setNouvelUtilisateur({ nom: "", role: "", email: "", specialty: "" });
    setAfficherFormulaire(false);
  };

  const supprimerUtilisateur = (index) => {
    const updatedUsers = utilisateurs.filter((_, i) => i !== index);
    setUtilisateurs(updatedUsers);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "accueil":
        return (
          <div>
            <h2>Bienvenue {userName || "Administrateur"}</h2>
            <p>Gérez les utilisateurs, les paramètres et le bon fonctionnement du système.</p>

            <div className="metrics-grid">
              <div className="metric-card" onClick={() => setActiveTab("utilisateurs") && setFilterRole("Patient")}>
                👩 Patients : {stats.patients}
              </div>
              <div className="metric-card" onClick={() => setActiveTab("utilisateurs") && setFilterRole("Médecin")}>
                👨 Médecins : {stats.medecins}
              </div>
              <div className="metric-card" onClick={() => setActiveTab("utilisateurs") && setFilterRole("Admin")}>
                🧑‍💼 Admins : {stats.admins}
              </div>
            </div>
          </div>
        );

      case "utilisateurs":
        const utilisateursFiltres = utilisateurs.filter(
          (u) =>
            (filterRole === "all" ? true : u.role === filterRole) &&
            (u.nom.toLowerCase().includes(recherche.toLowerCase()) ||
              u.role.toLowerCase().includes(recherche.toLowerCase()))
        );

        return (
          <div>
            <h2>Utilisateurs</h2>

            {/* Filtres par rôle */}
            <div className="role-filters">
              <button onClick={() => setFilterRole("all")}>Tous</button>
              <button onClick={() => setFilterRole("Patient")}>Patients</button>
              <button onClick={() => setFilterRole("Médecin")}>Médecins</button>
              <button onClick={() => setFilterRole("Admin")}>Admins</button>
            </div>

            {/* Recherche et ajout */}
            <div className="toolbar">
              <input
                type="text"
                placeholder="🔍 Rechercher un utilisateur..."
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
                className="search-input"
              />
              <button
                className="add-button"
                onClick={() => setAfficherFormulaire(!afficherFormulaire)}
              >
                {afficherFormulaire ? "❌ Fermer le formulaire" : "➕ Ajouter un utilisateur"}
              </button>
            </div>

            {afficherFormulaire && (
              <form className="user-form" onSubmit={ajouterUtilisateur}>
                <input
                  type="text"
                  placeholder="Nom complet"
                  value={nouvelUtilisateur.nom}
                  onChange={(e) =>
                    setNouvelUtilisateur({ ...nouvelUtilisateur, nom: e.target.value })
                  }
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={nouvelUtilisateur.email}
                  onChange={(e) =>
                    setNouvelUtilisateur({ ...nouvelUtilisateur, email: e.target.value })
                  }
                />
                <select
                  value={nouvelUtilisateur.role}
                  onChange={(e) =>
                    setNouvelUtilisateur({ ...nouvelUtilisateur, role: e.target.value })
                  }
                >
                  <option value="">-- Choisir un rôle --</option>
                  <option value="Patient">Patient</option>
                  <option value="Médecin">Médecin</option>
                  <option value="Admin">Admin</option>
                </select>
                {nouvelUtilisateur.role === "Médecin" && (
                  <input
                    type="text"
                    placeholder="Spécialité"
                    value={nouvelUtilisateur.specialty}
                    onChange={(e) =>
                      setNouvelUtilisateur({ ...nouvelUtilisateur, specialty: e.target.value })
                    }
                  />
                )}
                <button type="submit" className="save-button">✅ Enregistrer</button>
              </form>
            )}

            <ul className="user-list">
              {utilisateursFiltres.map((u, index) => (
                <li key={index} className="user-item">
                  {u.emoji} <strong>{u.nom}</strong>
                  {u.role === "Médecin" && u.specialty ? ` (${u.specialty})` : ""} — {u.role}
                  <br />
                  <span className="email">{u.email}</span>
                  <button
                    className="delete-button"
                    onClick={() => supprimerUtilisateur(index)}
                  >
                    🗑 Supprimer
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );

      case "parametres":
        return (
          <div>
            <h2>Paramètres</h2>
            <p>Configurer les rôles, les droits d’accès et les informations du système.</p>
            <ul>
              <li>⚙️ Modifier le mot de passe</li>
              <li>🔒 Gérer les autorisations</li>
              <li>📊 Sauvegarder les données</li>
            </ul>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container dashboard-admin">
      <aside className="sidebar">
        <h1>Gestion Administrateur</h1>
        <ul>
          <li onClick={() => setActiveTab("accueil")}>Accueil</li>
          <li onClick={() => setActiveTab("utilisateurs")}>Utilisateurs</li>
          <li onClick={() => setActiveTab("parametres")}>Paramètres</li>
        </ul>
      </aside>

      <main className="dashboard-content">{renderContent()}</main>
    </div>
  );
}

export default DashboardAdmin;
