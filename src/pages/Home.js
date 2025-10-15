import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="background-overlay"></div>

      <header className="home-header">
        <h1>BIENVENUE SUR NOTRE APPLICATION "KAY FADIOU"</h1>
        <p>
          Consultez vos médecins en ligne, gérez vos rendez-vous et suivez vos
          traitements facilement.
        </p>

        {/* Boutons S’inscrire / Se connecter */}
        <div className="auth-buttons">
          <Link to="/register" className="btn-register">
            S’inscrire
          </Link>
          <Link to="/login" className="btn-login">
            Se connecter
          </Link>
        </div>

        {/* Boutons des espaces */}
        <div className="home-buttons">
          <Link to="/dashboard-patient" className="btn btn-patient">
            Espace Patient
          </Link>
          <Link to="/dashboard-medecin" className="btn btn-medecin">
            Espace Médecin
          </Link>
          <Link to="/dashboard-admin" className="btn btn-admin">
            Espace Admin
          </Link>
        </div>
      </header>

      <section className="home-info">
        <div className="info-card">
          <h3>👩‍⚕️ Consultation rapide</h3>
          <p>Obtenez un rendez-vous en quelques clics sans vous déplacer.</p>
        </div>
        <div className="info-card">
          <h3>💊 Ordonnances en ligne</h3>
          <p>Recevez et téléchargez vos ordonnances numériques sécurisées.</p>
        </div>
        <div className="info-card">
          <h3>📈 Suivi personnalisé</h3>
          <p>Consultez l’historique de vos soins et statistiques santé.</p>
        </div>
      </section>

      <footer>
        © 2025 Plateforme de Téléconsultation — Tous droits réservés.
      </footer>
    </div>
  );
}

export default Home;
