const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Cette route est spécifique pour l'affichage de ta liste
router.get('/fetch-all', async (req, res) => {
    const query = `
        SELECT c.*, s.nom, s.prenom 
        FROM convention c
        JOIN stagiaire s ON c.id_stagiaire = s.id_stagiaire
        ORDER BY c.id_convention DESC
    `;
    try {
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de la récupération des données" });
    }
});

module.exports = router;