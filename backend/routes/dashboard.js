const express = require("express");
const router = express.Router();
const db = require("../config/database");

// ===============================
// ✅ ROUTE DASHBOARD (Tableau de bord)
// ===============================
router.get("/", (req, res) => {
  const query = `
    SELECT 
      s.id_stagiaire,
      s.nom,
      s.prenom,
      t.nom_type AS type_stagiaire,
      st.service_accueil AS service_accueil,
      st.date_debut,
      st.date_fin,
      CASE 
        WHEN st.date_fin IS NOT NULL AND st.date_fin < CURDATE() THEN 'Terminé'
        WHEN st.date_debut IS NOT NULL AND st.date_debut <= CURDATE() 
             AND (st.date_fin IS NULL OR st.date_fin >= CURDATE()) THEN 'En cours'
        ELSE 'À venir'
      END AS statut
    FROM stagiaire s
    LEFT JOIN type_stagiaires t ON s.id_type = t.id_type
    LEFT JOIN stage st ON s.id_stagiaire = st.id_stagiaire
    ORDER BY s.id_stagiaire DESC
    LIMIT 10;
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Erreur SQL :", err);
      res.status(500).json({ error: "Erreur lors de la récupération du tableau de bord" });
    } else {
      console.log("✅ Données tableau de bord récupérées avec succès");
      res.json(results);
    }
  });
});

module.exports = router;
