const express = require('express');
const router = express.Router();
const db = require('../config/database');

/**
 * GET - Récupérer tous les stages avec jointures
 * Permet d'afficher le nom du stagiaire et le libellé de la nature (Académique/Perfectionnement)
 */
router.get('/', async (req, res) => {
  try {
    const [results] = await db.query(`
      SELECT 
        s.*, 
        st.nom AS stagiaire_nom, 
        st.prenom AS stagiaire_prenom,
        n.libelle AS nature_libelle
      FROM stage s
      JOIN stagiaire st ON s.id_stagiaire = st.id_stagiaire
      LEFT JOIN nature_stage n ON s.id_nature_stage = n.id_nature_stage
      ORDER BY s.date_debut DESC
    `);
    res.json(results);
  } catch (error) {
    console.error('Erreur GET stages:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST - Créer un nouveau stage
 */
router.post('/', async (req, res) => {
  try {
    const { 
      id_stagiaire, 
      id_nature_stage, 
      service_accueil, 
      encadrant_responsable, 
      date_debut, 
      date_fin 
    } = req.body;

    // Validation des champs obligatoires
    if (!id_stagiaire || !id_nature_stage || !service_accueil || !date_debut || !date_fin) {
      return res.status(400).json({ error: 'Champs obligatoires manquants' });
    }

    const [result] = await db.query(`
      INSERT INTO stage (
        id_stagiaire, 
        id_nature_stage, 
        service_accueil,
        encadrant_responsable, 
        date_debut, 
        date_fin
      ) VALUES (?, ?, ?, ?, ?, ?)
    `, [id_stagiaire, id_nature_stage, service_accueil, encadrant_responsable, date_debut, date_fin]);

    res.status(201).json({ message: 'Stage créé avec succès', id: result.insertId });
  } catch (error) {
    console.error('Erreur création stage:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la création' });
  }
});

/**
 * PUT - Modifier un stage existant
 * Note : Utilise bien id_nature_stage pour mettre à jour les statistiques
 */
router.put('/:id', async (req, res) => {
  try {
    const { 
      id_stagiaire, 
      id_nature_stage, 
      service_accueil, 
      encadrant_responsable, 
      date_debut, 
      date_fin 
    } = req.body;

    const [result] = await db.query(`
      UPDATE stage SET
        id_stagiaire = ?, 
        id_nature_stage = ?, 
        service_accueil = ?,
        encadrant_responsable = ?, 
        date_debut = ?, 
        date_fin = ?
      WHERE id_stage = ?
    `, [
      id_stagiaire, 
      id_nature_stage, 
      service_accueil, 
      encadrant_responsable, 
      date_debut, 
      date_fin, 
      req.params.id
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Stage non trouvé' });
    }

    res.json({ message: 'Stage modifié avec succès' });
  } catch (error) {
    console.error('Erreur modification stage:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la modification' });
  }
});

/**
 * DELETE - Supprimer un stage
 */
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM stage WHERE id_stage = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Stage non trouvé' });
    }

    res.json({ message: 'Stage supprimé avec succès' });
  } catch (error) {
    console.error('Erreur suppression stage:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la suppression' });
  }
});

module.exports = router;