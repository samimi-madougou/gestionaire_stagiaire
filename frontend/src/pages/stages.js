import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

function Stage() {
  const [stages, setStages] = useState([]);
  const [stagiaires, setStagiaires] = useState([]);
  const [natures, setNatures] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingStage, setEditingStage] = useState(null);
  const [formData, setFormData] = useState({
    id_stagiaire: '',
    id_nature_stage: '',
    service_accueil: '',
    encadrant_responsable: '',
    date_debut: '',
    date_fin: ''
  });

  const fetchData = async () => {
    try {
      const [resStages, resStagiaires, resNatures] = await Promise.all([
        axios.get('http://localhost:5000/api/stage'),
        axios.get('http://localhost:5000/api/stagiaire'),
        axios.get('http://localhost:5000/api/nature')
      ]);
      setStages(resStages.data);
      setStagiaires(resStagiaires.data);
      setNatures(resNatures.data);
    } catch (error) {
      console.error('Erreur chargement des données:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    setEditingStage(null);
    setFormData({
      id_stagiaire: '',
      id_nature_stage: '',
      service_accueil: '',
      encadrant_responsable: '',
      date_debut: '',
      date_fin: ''
    });
    setShowForm(true);
  };

  const handleEdit = (stage) => {
    setEditingStage(stage);
    setFormData({
      id_stagiaire: String(stage.id_stagiaire),
      id_nature_stage: String(stage.id_nature_stage),
      service_accueil: stage.service_accueil || '',
      encadrant_responsable: stage.encadrant_responsable || '',
      date_debut: stage.date_debut ? stage.date_debut.split('T')[0] : '',
      date_fin: stage.date_fin ? stage.date_fin.split('T')[0] : ''
    });
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!formData.id_stagiaire || !formData.id_nature_stage || !formData.service_accueil || !formData.date_debut || !formData.date_fin) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      if (editingStage) {
        await axios.put(`http://localhost:5000/api/stage/${editingStage.id_stage}`, formData);
      } else {
        await axios.post('http://localhost:5000/api/stage', formData);
      }
      fetchData(); // Rafraîchit TOUT (stages + compteurs natures)
      setShowForm(false);
      alert('Opération réussie !');
    } catch (error) {
      alert("Erreur lors de l'enregistrement");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer ce stage ?')) {
      await axios.delete(`http://localhost:5000/api/stage/${id}`);
      fetchData();
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title"> Gestion des Stages</h1>
        <button className="btn btn-primary" onClick={handleAdd}>➕ Nouveau Stage</button>
      </div>

      {showForm && (
        <div className="card">
          <h2 className="card-title">{editingStage ? 'Modifier le Stage' : 'Ajouter un Stage'}</h2>
          <div className="form-group">
            <label>Stagiaire *</label>
            <select name="id_stagiaire" value={formData.id_stagiaire} onChange={handleChange} className="form-input">
              <option value="">-- Choisir --</option>
              {stagiaires.map(s => <option key={s.id_stagiaire} value={s.id_stagiaire}>{s.nom} {s.prenom}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Nature du stage *</label>
            <select name="id_nature_stage" value={formData.id_nature_stage} onChange={handleChange} className="form-input">
              <option value="">-- Choisir --</option>
              {natures.map(n => <option key={n.id_nature_stage} value={n.id_nature_stage}>{n.libelle}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Service d'accueil *</label>
            <input type="text" name="service_accueil" value={formData.service_accueil} onChange={handleChange} className="form-input" />
          </div>
          <div className="form-group">
            <label>Encadrant</label>
            <input type="text" name="encadrant_responsable" value={formData.encadrant_responsable} onChange={handleChange} className="form-input" />
          </div>
          <div className="form-group">
            <label>Date Début</label>
            <input type="date" name="date_debut" value={formData.date_debut} onChange={handleChange} className="form-input" />
          </div>
          <div className="form-group">
            <label>Date Fin</label>
            <input type="date" name="date_fin" value={formData.date_fin} onChange={handleChange} className="form-input" />
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" onClick={handleSave}>Enregistrer</button>
            <button className="btn btn-secondary" onClick={() => setShowForm(false)}>Annuler</button>
          </div>
        </div>
      )}

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Stagiaire</th>
              <th>Nature</th>
              <th>Service</th>
              <th>Période</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {stages.map(st => (
              <tr key={st.id_stage}>
                <td>{st.stagiaire_nom} {st.stagiaire_prenom}</td>
                <td><span className="badge">{st.nature_libelle}</span></td>
                <td>{st.service_accueil}</td>
                <td>{st.date_debut?.split('T')[0]} au {st.date_fin?.split('T')[0]}</td>
                <td>
                  <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(st)}>✏️</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(st.id_stage)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Stage;