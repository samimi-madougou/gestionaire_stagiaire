const express = require('express');
const router = express.Router();
const db = require('../config/database');


// GET - Récupérer les natures avec le COMPTEUR de stagiaires par type
// GET - Récupérer les natures avec le COMPTEUR
router.get('/', async (req, res) => {
  try {
    const [results] = await db.query(`
      SELECT 
        n.id_nature_stage, 
        n.libelle, 
        COUNT(s.id_stage) AS nombre_stages
      FROM nature_stage n
      LEFT JOIN stage s ON s.id_nature_stage = n.id_nature_stage
      WHERE n.actif = 1
      GROUP BY n.id_nature_stage, n.libelle
    `);
    
    // 💡 Ajoute ce log pour vérifier tes données dans le terminal Node
    console.log("Données envoyées au frontend :", results); 
    
    res.json(results);
  } catch (error) {
    console.error('Erreur SQL :', error);
    res.status(500).json({ error: error.message });
  }
});
// 🔹 POST - Créer une nouvelle nature
router.post('/', async (req, res) => {
  try {
    const { libelle } = req.body;
    if (!libelle) {
      return res.status(400).json({ error: 'Le libellé est obligatoire' });
    }

    const [result] = await db.query(
      'INSERT INTO nature_stage (libelle, actif) VALUES (?, 1)',
      [libelle]
    );

    res.status(201).json({
      message: 'Nature créée avec succès',
      id: result.insertId,
      libelle: libelle,
      nombre_stages: 0
    });
  } catch (error) {
    console.error('Erreur création nature:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// 🔹 PUT - Modifier une nature
router.put('/:id', async (req, res) => {
  try {
    const { libelle } = req.body;
    const [result] = await db.query(
      'UPDATE nature_stage SET libelle = ? WHERE id_nature_stage = ?',
      [libelle, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Nature non trouvée' });
    }
    res.json({ message: 'Nature modifiée avec succès' });
  } catch (error) {
    console.error('Erreur modification nature:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// 🔹 DELETE - Désactivation (Soft Delete) au lieu de suppression physique
// On change le statut actif à 0 pour ne pas perdre l'historique des stages
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query(
      'UPDATE nature_stage SET actif = 0 WHERE id_nature_stage = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Nature non trouvée' });
    }

    res.json({ message: 'Nature désactivée avec succès' });
  } catch (error) {
    console.error('Erreur suppression nature:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;