const express = require('express');
const router = express.Router();
const db = require('../config/database');

// --- TON CODE EXISTANT (NE PAS TOUCHER) ---

// ROUTE : Récupérer la liste pour la sélection (Auto-complétion)
router.get('/stagiaires-list', async (req, res) => {
    try {
        const [rows] = await db.query("SELECT id_stagiaire, nom, prenom, telephone, email FROM stagiaire");
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de la récupération" });
    }
});

// ROUTE : Enregistrer la convention
router.post('/add', async (req, res) => {
    const { 
        id_stagiaire, numero_convention, civilite, titre_diplome, 
        unite_recherche, responsable_nom, responsable_titre, 
        telephone_stagiaire, email_stagiaire, date_signature,
        date_debut_stage, date_fin_stage, duree_mois
    } = req.body;

    const query = `
        INSERT INTO convention (
            id_stagiaire, numero_convention, civilite, titre_diplome, 
            unite_recherche, responsable_nom, responsable_titre, 
            telephone_stagiaire, email_stagiaire, date_signature,
            date_debut_stage, date_fin_stage, duree_mois
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    try {
        await db.query(query, [
            id_stagiaire, numero_convention, civilite, titre_diplome, 
            unite_recherche, responsable_nom, responsable_titre, 
            telephone_stagiaire, email_stagiaire, date_signature,
            date_debut_stage, date_fin_stage, duree_mois
        ]);
        res.status(201).json({ message: "Convention enregistrée avec succès !" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de l'enregistrement" });
    }
});

// --- LA PARTIE AJOUTÉE POUR TA LISTE (INDISPENSABLE) ---

// ROUTE : Récupérer TOUTES les conventions pour l'affichage dans le tableau
router.get('/all', async (req, res) => {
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
        console.error("Erreur dans la route /all :", err);
        res.status(500).json({ error: "Impossible de charger la liste" });
    }
});

module.exports = router;