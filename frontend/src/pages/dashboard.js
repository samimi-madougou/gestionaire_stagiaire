import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function Dashboard() {
  const [stats, setStats] = useState({
    totalStagiaires: 0,
    stagesEnCours: 0,
    stagesTermines: 0,
    typesDisponibles: 0,
  });

  const [recentStagiaires, setRecentStagiaires] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const stagiairesRes = await axios.get("http://localhost:5000/api/stagiaire");
      const typesRes = await axios.get("http://localhost:5000/api/type-stagiaire");
      const stagesRes = await axios.get("http://localhost:5000/api/stage");

      const stagiaires = stagiairesRes.data || [];
      const types = typesRes.data || [];
      const stages = stagesRes.data || [];

      // Fusionner TOUTES les données du stage (y compris service_accueil)
      const stagiairesAvecDates = stagiaires.map((s) => {
        const stage = stages.find((st) => st.id_stagiaire === s.id_stagiaire);
        return {
          ...s,
          date_debut: stage?.date_debut || null,
          date_fin: stage?.date_fin || null,
          service_accueil: stage?.service_accueil || null,
        };
      });

      // Calcul du statut automatique
      const now = new Date();
      const stagiairesStatut = stagiairesAvecDates.map((s) => {
        if (!s.date_debut || !s.date_fin) {
          return { ...s, statut: "Inconnu" };
        }

        const debut = new Date(s.date_debut);
        const fin = new Date(s.date_fin);
        const diffJours = (fin - now) / (1000 * 60 * 60 * 24);

        let statut = "";
        if (now >= debut && now <= fin) {
          if (diffJours <= 14) statut = "Presque à terme";
          else statut = "En cours";
        } else if (now > fin) {
          statut = "Terminé";
        } else {
          statut = "À venir";
        }

        return { ...s, statut };
      });

      // Statistiques globales
      const total = stagiairesStatut.length;
      const enCours = stagiairesStatut.filter((s) => s.statut === "En cours").length;
      const termines = stagiairesStatut.filter((s) => s.statut === "Terminé").length;

      // Trier les stagiaires récents (5 derniers)
      const recents = stagiairesStatut
        .sort((a, b) => new Date(b.date_debut) - new Date(a.date_debut))
        .slice(0, 5);

      setStats({
        totalStagiaires: total,
        stagesEnCours: enCours,
        stagesTermines: termines,
        typesDisponibles: types.length,
      });

      setRecentStagiaires(recents);
    } catch (error) {
      console.error("Erreur lors du chargement du tableau de bord :", error);
    }
  };

  // Couleur du statut
  const getStatutColor = (statut) => {
    switch (statut) {
      case "En cours":
        return "badge-success";
      case "Terminé":
        return "badge-danger";
      case "Presque à terme":
        return "badge-warning";
      case "À venir":
        return "badge-info";
      default:
        return "badge-secondary";
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title"> Tableau de Bord</h1>
      </div>

      {/* Statistiques principales */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
          marginBottom: "2rem",
        }}
      >
        <div className="card" style={{ borderLeft: "4px solid #3498db" }}>
          <div style={{ fontSize: "3rem" }}>👥</div>
          <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#3498db" }}>
            {stats.totalStagiaires}
          </div>
          <div style={{ color: "#7f8c8d" }}>Total Stagiaires</div>
        </div>

        <div className="card" style={{ borderLeft: "4px solid #4CAF50" }}>
          <div style={{ fontSize: "3rem" }}>✅</div>
          <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#4CAF50" }}>
            {stats.stagesEnCours}
          </div>
          <div style={{ color: "#7f8c8d" }}>Stages en Cours</div>
        </div>

        <div className="card" style={{ borderLeft: "4px solid #e74c3c" }}>
          <div style={{ fontSize: "3rem" }}>🏁</div>
          <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#e74c3c" }}>
            {stats.stagesTermines}
          </div>
          <div style={{ color: "#7f8c8d" }}>Stages Terminés</div>
        </div>

        <div className="card" style={{ borderLeft: "4px solid #f39c12" }}>
          <div style={{ fontSize: "3rem" }}>🏷️</div>
          <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#f39c12" }}>
            {stats.typesDisponibles}
          </div>
          <div style={{ color: "#7f8c8d" }}>Types de Stagiaires</div>
        </div>
      </div>

      {/* Liste des stagiaires récents */}
      <div className="card">
        <h2 className="card-title"> Stagiaires Récents</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Service d'accueil</th>
                <th>Date Début</th>
                <th>Date Fin</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {recentStagiaires.length === 0 ? (
                <tr>
                  <td colSpan="5">Aucun stagiaire enregistré</td>
                </tr>
              ) : (
                recentStagiaires.map((s, i) => (
                  <tr key={i}>
                    <td>{s.nom} {s.prenom}</td>
                    <td>{s.service_accueil || "—"}</td>
                    <td>{s.date_debut ? new Date(s.date_debut).toLocaleDateString("fr-FR") : "—"}</td>
                    <td>{s.date_fin ? new Date(s.date_fin).toLocaleDateString("fr-FR") : "—"}</td>
                    <td>
                      <span className={`badge ${getStatutColor(s.statut)}`}>
                        {s.statut}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;