const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET - Tous les stagiaires
router.get('/', async (req, res) => {
  try {
    const [stagiaires] = await db.query(`
      SELECT s.*, t.libelle as type_libelle
      FROM stagiaire s
      LEFT JOIN type_stagiaire t ON s.id_type_stagiaire = t.id_type_stagiaire
      ORDER BY s.nom, s.prenom
    `);
    res.json(stagiaires);
  } catch (error) {
    console.error('Erreur récupération stagiaires:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// GET - Un stagiaire par ID
router.get('/:id', async (req, res) => {
  try {
    const [stagiaires] = await db.query(`
      SELECT s.*, t.libelle as type_libelle
      FROM stagiaire s
      LEFT JOIN type_stagiaire t ON s.id_type_stagiaire = t.id_type_stagiaire
      WHERE s.id_stagiaire = ?
    `, [req.params.id]);

    if (stagiaires.length === 0) return res.status(404).json({ error: 'Stagiaire non trouvé' });
    res.json(stagiaires[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// POST - Créer un stagiaire
router.post('/', async (req, res) => {
  try {
    const { nom, prenom, sexe, date_naissance, telephone, email, adresse, id_type_stagiaire } = req.body;
    if (!nom || !prenom || !sexe || !id_type_stagiaire)
      return res.status(400).json({ error: 'Champs obligatoires manquants' });

    const [result] = await db.query(`
      INSERT INTO stagiaire 
      (nom, prenom, sexe, date_naissance, telephone, email, adresse, id_type_stagiaire)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [nom, prenom, sexe, date_naissance, telephone, email, adresse, id_type_stagiaire]);

    res.status(201).json({ message: 'Stagiaire créé avec succès', id: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// PUT - Modifier un stagiaire
router.put('/:id', async (req, res) => {
  try {
    const { nom, prenom, sexe, date_naissance, telephone, email, adresse, id_type_stagiaire } = req.body;
    const [result] = await db.query(`
      UPDATE stagiaire SET
        nom=?, prenom=?, sexe=?, date_naissance=?,
        telephone=?, email=?, adresse=?, id_type_stagiaire=?
      WHERE id_stagiaire=?
    `, [nom, prenom, sexe, date_naissance, telephone, email, adresse, id_type_stagiaire, req.params.id]);

    if (result.affectedRows === 0) return res.status(404).json({ error: 'Stagiaire non trouvé' });
    res.json({ message: 'Stagiaire modifié avec succès' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// DELETE - Supprimer un stagiaire
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM stagiaire WHERE id_stagiaire=?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Stagiaire non trouvé' });
    res.json({ message: 'Stagiaire supprimé avec succès' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
