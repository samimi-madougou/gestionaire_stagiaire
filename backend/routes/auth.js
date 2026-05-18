const express = require('express');
const router = express.Router();
const db = require('../config/database');

// ROUTE : Connexion (Login)
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        // On cherche l'utilisateur avec ce nom et ce mot de passe
        const [rows] = await db.query(
            "SELECT id_user, username, nom, prenom, role FROM utilisateurs WHERE username = ? AND password = ?", 
            [username, password]
        );

        if (rows.length > 0) {
            // Si on trouve une correspondance, on renvoie les infos
            res.json({ 
                success: true, 
                user: rows[0] 
            });
        } else {
            // Sinon, on dit que c'est faux
            res.status(401).json({ 
                success: false, 
                message: "Identifiants incorrects" 
            });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur serveur lors de la connexion" });
    }
});

module.exports = router;