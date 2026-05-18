import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

function Stagiaire() {
  const [stagiaires, setStagiaires] = useState([]);
  const [types, setTypes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingStagiaire, setEditingStagiaire] = useState(null);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    sexe: 'Masculin',
    date_naissance: '',
    telephone: '',
    email: '',
    adresse: '',
    id_type_stagiaire: ''
  });

  // --- FETCH STAGIAIRES ---
  const fetchStagiaires = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/stagiaire');
      setStagiaires(res.data);
    } catch (error) {
      console.error('Erreur fetch stagiaires:', error);
    }
  };

  // --- FETCH TYPES ---
  const fetchTypes = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/type-stagiaire');
      setTypes(res.data);

      // Si aucun type sélectionné, on prend le premier
      if (res.data.length > 0 && !formData.id_type_stagiaire) {
        setFormData(prev => ({
          ...prev,
          id_type_stagiaire: String(res.data[0].id_type_stagiaire)
        }));
      }
    } catch (error) {
      console.error('Erreur fetch types:', error);
    }
  };

  useEffect(() => {
  fetchTypes();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

  // --- FORM HANDLERS ---
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (types.length === 0) {
      alert('Les types de stagiaire ne sont pas encore chargés.');
      return;
    }

    setEditingStagiaire(null);
    setFormData({
      nom: '',
      prenom: '',
      sexe: 'Masculin',
      date_naissance: '',
      telephone: '',
      email: '',
      adresse: '',
      id_type_stagiaire: String(types[0].id_type_stagiaire)
    });
    setShowForm(true);
  };

  const handleEdit = (stagiaire) => {
    setEditingStagiaire(stagiaire);
    setFormData({
      nom: stagiaire.nom || '',
      prenom: stagiaire.prenom || '',
      sexe: stagiaire.sexe || 'Masculin',
      date_naissance: stagiaire.date_naissance ? stagiaire.date_naissance.split('T')[0] : '',
      telephone: stagiaire.telephone || '',
      email: stagiaire.email || '',
      adresse: stagiaire.adresse || '',
      id_type_stagiaire: String(stagiaire.id_type_stagiaire || (types.length > 0 ? types[0].id_type_stagiaire : ''))
    });
    setShowForm(true);
  };

  const handleSave = async () => {
    try {
      if (!formData.nom || !formData.prenom || !formData.id_type_stagiaire) {
        alert('Nom, prénom et type sont obligatoires');
        return;
      }

      if (editingStagiaire) {
        await axios.put(`http://localhost:5000/api/stagiaire/${editingStagiaire.id_stagiaire}`, formData);
        alert('Stagiaire modifié avec succès !');
      } else {
        await axios.post('http://localhost:5000/api/stagiaire', formData);
        alert('Stagiaire ajouté avec succès !');
      }

      fetchStagiaires();
      setShowForm(false);
    } catch (error) {
      console.error('Erreur save stagiaire:', error);
      alert('Erreur lors de l\'enregistrement');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce stagiaire ?')) {
      try {
        await axios.delete(`http://localhost:5000/api/stagiaire/${id}`);
        fetchStagiaires();
      } catch (error) {
        console.error('Erreur delete stagiaire:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title"> Stagiaires</h1>
        <button className="btn btn-primary" onClick={handleAdd}>➕ Nouveau Stagiaire</button>
      </div>

      {showForm && (
        <div className="card">
          <h2 className="card-title">{editingStagiaire ? 'Modifier Stagiaire' : 'Ajouter Stagiaire'}</h2>

          <div className="form-group">
            <label>Nom *</label>
            <input type="text" name="nom" value={formData.nom} onChange={handleChange} className="form-input" />
          </div>

          <div className="form-group">
            <label>Prénom *</label>
            <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} className="form-input" />
          </div>

          <div className="form-group">
            <label>Sexe *</label>
            <select name="sexe" value={formData.sexe} onChange={handleChange} className="form-input">
              <option value="Masculin">Masculin</option>
              <option value="Féminin">Féminin</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date de naissance</label>
            <input type="date" name="date_naissance" value={formData.date_naissance} onChange={handleChange} className="form-input" />
          </div>

          <div className="form-group">
            <label>Téléphone</label>
            <input type="text" name="telephone" value={formData.telephone} onChange={handleChange} className="form-input" />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-input" />
          </div>

          <div className="form-group">
            <label>Adresse</label>
            <input type="text" name="adresse" value={formData.adresse} onChange={handleChange} className="form-input" />
          </div>

          <div className="form-group">
            <label>Type de stagiaire *</label>
            <select
              name="id_type_stagiaire"
              value={formData.id_type_stagiaire}
              onChange={handleChange}
              className="form-input"
            >
              {types.map(t => (
                <option key={t.id_type_stagiaire} value={String(t.id_type_stagiaire)}>
                  {t.libelle}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button className="btn btn-primary" onClick={handleSave}>💾 Enregistrer</button>
            <button className="btn btn-secondary" onClick={() => setShowForm(false)}>❌ Annuler</button>
          </div>
        </div>
      )}

      <div className="card">
        <h2 className="card-title">Liste des stagiaires</h2>
        {stagiaires.length === 0 ? (
          <p>Aucun stagiaire enregistré</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Prénom</th>
                  <th>Sexe</th>
                  <th>Date Naissance</th>
                  <th>Téléphone</th>
                  <th>Email</th>
                  <th>Adresse</th>
                  <th>Type</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {stagiaires.map(s => (
                  <tr key={s.id_stagiaire}>
                    <td>{s.nom}</td>
                    <td>{s.prenom}</td>
                    <td>{s.sexe}</td>
                    <td>{s.date_naissance ? s.date_naissance.split('T')[0] : ''}</td>
                    <td>{s.telephone}</td>
                    <td>{s.email}</td>
                    <td>{s.adresse}</td>
                    <td>{s.type_libelle || '-'}</td>
                    <td>
                      <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(s)}>✏️</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s.id_stagiaire)}>🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Stagiaire;
