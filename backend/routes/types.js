const express = require('express');
const router = express.Router();
const db = require('../config/database');

/**
 * GET - Récupérer tous les types de stagiaires actifs
 * Calcule automatiquement le nombre de stagiaires pour chaque type (ex: Civicard, Académique)
 */
router.get('/', async (req, res) => {
  try {
    const [results] = await db.query(`
      SELECT 
        ts.id_type_stagiaire,
        ts.libelle,
        COUNT(s.id_stagiaire) AS nombre_stagiaires
      FROM type_stagiaire ts
      LEFT JOIN stagiaire s ON s.id_type_stagiaire = ts.id_type_stagiaire
      WHERE ts.actif = 1
      GROUP BY ts.id_type_stagiaire, ts.libelle
      ORDER BY ts.libelle ASC
    `);
    res.json(results);
  } catch (error) {
    console.error('Erreur lors de la récupération des types :', error);
    res.status(500).json({ error: 'Erreur serveur lors de la récupération des données' });
  }
});

/**
 * POST - Créer un nouveau type de stagiaire (ex: Civicard)
 */
router.post('/', async (req, res) => {
  try {
    const { libelle } = req.body;

    if (!libelle || libelle.trim() === '') {
      return res.status(400).json({ error: 'Le libellé est obligatoire' });
    }

    const [result] = await db.query(
      'INSERT INTO type_stagiaire (libelle, actif) VALUES (?, 1)',
      [libelle.trim()]
    );

    res.status(201).json({ 
      message: 'Type de stagiaire créé avec succès', 
      id: result.insertId 
    });
  } catch (error) {
    console.error('Erreur lors de la création du type :', error);
    res.status(500).json({ error: 'Erreur serveur lors de la création' });
  }
});

/**
 * PUT - Modifier un type de stagiaire existant
 */
router.put('/:id', async (req, res) => {
  try {
    const { libelle } = req.body;
    const { id } = req.params;

    if (!libelle || libelle.trim() === '') {
      return res.status(400).json({ error: 'Le libellé ne peut pas être vide' });
    }

    const [result] = await db.query(
      'UPDATE type_stagiaire SET libelle = ? WHERE id_type_stagiaire = ?',
      [libelle.trim(), id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Type de stagiaire non trouvé' });
    }

    res.json({ message: 'Type de stagiaire mis à jour avec succès' });
  } catch (error) {
    console.error('Erreur lors de la modification du type :', error);
    res.status(500).json({ error: 'Erreur serveur lors de la modification' });
  }
});

/**
 * DELETE - Désactiver un type (Soft Delete)
 * On vérifie d'abord si le type est utilisé pour éviter les erreurs d'intégrité
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Vérifier si des stagiaires sont liés à ce type
    const [usageCheck] = await db.query(
      'SELECT COUNT(*) as count FROM stagiaire WHERE id_type_stagiaire = ?',
      [id]
    );

    if (usageCheck[0].count > 0) {
      return res.status(400).json({ 
        error: `Impossible de supprimer : ${usageCheck[0].count} stagiaire(s) sont liés à ce type.` 
      });
    }

    // 2. Si libre, on désactive (actif = 0)
    const [result] = await db.query(
      'UPDATE type_stagiaire SET actif = 0 WHERE id_type_stagiaire = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Type de stagiaire non trouvé' });
    }

    res.json({ message: 'Type de stagiaire désactivé avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression du type :', error);
    res.status(500).json({ error: 'Erreur serveur lors de la suppression' });
  }
});

module.exports = router;