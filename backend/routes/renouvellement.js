const express = require('express');
const router = express.Router();
const db = require('../config/database');

// RÉCUPÉRER TOUT
router.get('/all', async (req, res) => {
    try {
        const query = `
            SELECT 
                r.*, 
                s.nom, 
                s.prenom,
                st.date_fin AS ancienne_date_fin
            FROM renouvellement r
            JOIN stagiaire s ON r.id_stagiaire = s.id_stagiaire
            JOIN stage st ON s.id_stagiaire = st.id_stagiaire 
                AND st.id_stage = (
                    SELECT MAX(id_stage) 
                    FROM stage 
                    WHERE id_stagiaire = s.id_stagiaire
                )
            ORDER BY r.id_renouvellement DESC
        `;
        const [rows] = await db.query(query);
        res.status(200).json(rows);
    } catch (err) {
        console.error("Erreur SQL:", err);
        res.status(500).json({ message: "Erreur lors de la récupération des données" });
    }
});

// AJOUTER
router.post('/add', async (req, res) => {
    const { id_stagiaire, nouvelle_date_fin, motif } = req.body;
    try {
        const query = "INSERT INTO renouvellement (id_stagiaire, nouvelle_date_fin, motif) VALUES (?, ?, ?)";
        await db.query(query, [id_stagiaire, nouvelle_date_fin, motif]);
        res.status(201).json({ message: "Ajouté" });
    } catch (err) {
        res.status(500).json({ message: "Erreur" });
    }
});

// DÉCISION
router.put('/decision/:id', async (req, res) => {
    const { id } = req.params;
    const { statut } = req.body;
    try {
        const query = "UPDATE renouvellement SET statut = ?, date_decision = CURRENT_DATE WHERE id_renouvellement = ?";
        await db.query(query, [statut, id]);
        res.status(200).json({ message: "Mis à jour" });
    } catch (err) {
        res.status(500).json({ message: "Erreur" });
    }
});

module.exports = router;