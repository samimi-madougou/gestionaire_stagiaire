import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

function Renouvellements() {
  const [renouvellements, setRenouvellements] = useState([]);
  const [stagiaires, setStagiaires] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ id_stagiaire: '', nouvelle_date_fin: '', motif: '' });

  const API_URL = 'http://localhost:5000/api/renouvellements';

  const fetchData = async () => {
    try {
      const resR = await axios.get(`${API_URL}/all`);
      setRenouvellements(resR.data);
      const resS = await axios.get('http://localhost:5000/api/stagiaire');
      setStagiaires(resS.data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSave = async () => {
    try {
      await axios.post(`${API_URL}/add`, formData);
      setShowForm(false);
      setFormData({ id_stagiaire: '', nouvelle_date_fin: '', motif: '' });
      fetchData();
    } catch (e) { alert("Erreur"); }
  };

  const handleDecision = async (id, statut) => {
    try {
      await axios.put(`${API_URL}/decision/${id}`, { statut });
      fetchData();
    } catch (e) { alert("Erreur"); }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Suivi des Renouvellements</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>➕ Nouveau Renouvellement</button>
      </div>

      {showForm && (
        <div className="card shadow mb-4">
          <h2 className="card-title">Ajouter une demande</h2>
          <div className="form-group">
            <label>Stagiaire *</label>
            <select className="form-input" value={formData.id_stagiaire} onChange={(e) => setFormData({...formData, id_stagiaire: e.target.value})}>
              <option value="">-- Sélectionner --</option>
              {stagiaires.map(s => <option key={s.id_stagiaire} value={s.id_stagiaire}>{s.prenom} {s.nom}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Nouvelle Fin *</label>
            <input type="date" className="form-input" value={formData.nouvelle_date_fin} onChange={(e) => setFormData({...formData, nouvelle_date_fin: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Motif *</label>
            <textarea className="form-input" value={formData.motif} onChange={(e) => setFormData({...formData, motif: e.target.value})} />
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
                <th>Stagiaire</th>
                <th>Ancienne Fin</th>
                <th>Nouvelle Fin</th>
                <th>Motif</th>
                <th>Statut</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
                    {renouvellements.length === 0 ? (
                        <tr><td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>Aucun renouvellement trouvé</td></tr>
                    ) : (
                        renouvellements.map((r) => (
                        <tr key={r.id_renouvellement}>
                            <td><strong>{r.prenom} {r.nom}</strong></td>
                            
                            {/* COLONNE ANCIENNE FIN : On récupère la date du stage original */}
                            <td>
                                {r.ancienne_date_fin 
                                ? new Date(r.ancienne_date_fin).toLocaleDateString() 
                                : 'Date introuvable'}
                            </td>

                            {/* COLONNE NOUVELLE FIN : La date demandée dans le renouvellement */}
                            <td style={{ color: '#2ecc71', fontWeight: 'bold' }}>
                                {new Date(r.nouvelle_date_fin).toLocaleDateString()}
                            </td>

                            <td>{r.motif}</td>
                            
                            <td style={{ textAlign: 'center' }}>
                            <span className={`badge ${
                                r.statut === 'Accordé' ? 'bg-success' : 
                                r.statut === 'Refusé' ? 'bg-danger' : 'bg-warning'
                            }`}>
                                {r.statut}
                            </span>
                            </td>

                            <td style={{ textAlign: 'right' }}>
                            {r.statut === 'En attente' && (
                                <div style={{ display: 'flex', gap: '5px', justifyContent: 'flex-end' }}>
                                <button className="btn btn-primary btn-sm" onClick={() => handleDecision(r.id_renouvellement, 'Accordé')}>✅ Valider</button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDecision(r.id_renouvellement, 'Refusé')}>❌ Refuser</button>
                                </div>
                            )}
                            </td>
                        </tr>
                        ))
                    )}
                </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Renouvellements;