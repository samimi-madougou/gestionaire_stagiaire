import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

function Types() {
  const [types, setTypes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingType, setEditingType] = useState(null);
  const [newLibelle, setNewLibelle] = useState('');
  const [message, setMessage] = useState(null);

  const API_URL = 'http://localhost:5000/api/type-stagiaire';

  const fetchTypes = async () => {
    try {
      const res = await axios.get(API_URL);
      setTypes(res.data);
    } catch (error) {
      console.error('Erreur chargement types:', error);
    }
  };

  useEffect(() => {
    fetchTypes();
  }, []);

  const handleSave = async () => {
    if (!newLibelle.trim()) return alert('Le libellé est requis');
    try {
      if (editingType) {
        await axios.put(`${API_URL}/${editingType.id_type_stagiaire}`, { libelle: newLibelle });
      } else {
        await axios.post(API_URL, { libelle: newLibelle });
      }
      setNewLibelle('');
      setShowForm(false);
      fetchTypes();
      setMessage({ type: 'success', text: 'Opération réussie ! ✅' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      alert("Erreur lors de l'enregistrement");
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title"> Types de Stagiaires</h1>
        <button className="btn btn-primary" onClick={() => { setEditingType(null); setNewLibelle(''); setShowForm(true); }}>
          ➕ Nouveau Type
        </button>
      </div>

      {message && <div className={`alert alert-success`}>{message.text}</div>}

      {showForm && (
        <div className="card shadow mb-4">
          <h2 className="card-title">{editingType ? 'Modifier' : 'Ajouter un type'}</h2>
          <div className="form-group">
            <input 
              type="text" 
              className="form-input" 
              value={newLibelle} 
              onChange={(e) => setNewLibelle(e.target.value)}
              placeholder="Ex: Civicard, Académique..."
            />
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" onClick={handleSave}>Enregistrer</button>
            <button className="btn btn-secondary" onClick={() => setShowForm(false)}>Annuler</button>
          </div>
        </div>
      )}

      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Type de stagiaire</th>
                <th style={{ textAlign: 'center' }}>Total</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {types.map((t) => (
                <tr key={t.id_type_stagiaire}>
                  <td><strong>{t.libelle}</strong></td>
                  <td style={{ textAlign: 'center' }}>
                    <span className="badge bg-primary">{t.nombre_stagiaires}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => { setEditingType(t); setNewLibelle(t.libelle); setShowForm(true); }}>✏️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Types;