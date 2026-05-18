const express = require('express');
const router = express.Router();
const pool = require('../config/db'); // <-- si ton fichier de connexion est dans /config/db.js

// Route de test pour vérifier la base
router.get('/test-db', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT NOW() AS currentTime');
    res.json({ success: true, time: rows[0].currentTime });
  } catch (err) {
    console.error('Erreur lors du test DB:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
