import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

function Natures() {
  const [natures, setNatures] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- CHARGEMENT DES COMPTEURS ---
  const fetchNatures = async () => {
    try {
      // Cette route renvoie : id_nature_stage, libelle, nombre_stages
      const res = await axios.get('http://localhost:5000/api/nature');
      setNatures(res.data);
      setLoading(false);
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNatures();
  }, []);

  if (loading) return <div className="container"><p>Chargement des statistiques...</p></div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Statistiques des Stages</h1>
        <p className="text-muted">Répartition des stagiaires par type de stage</p>
      </div>

      {/* --- SECTION CARTES DE STATISTIQUES --- */}
      <div className="stats-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px', 
        marginBottom: '30px' 
      }}>
        {natures.length === 0 ? (
          <p>Aucune donnée disponible</p>
        ) : (
          natures.map((n) => (
            <div key={n.id_nature_stage} className="card stat-card" style={{ 
              textAlign: 'center', 
              borderTop: '5px solid #007bff',
              padding: '20px'
            }}>
              <h3 style={{ margin: '0', color: '#555', fontSize: '1.2rem' }}>{n.libelle}</h3>
              <p style={{ 
                fontSize: '48px', 
                fontWeight: 'bold', 
                margin: '15px 0', 
                color: '#007bff' 
              }}>
                {n.nombre_stages || 0}
              </p>
              <span style={{ 
                fontSize: '14px', 
                textTransform: 'uppercase', 
                letterSpacing: '1px', 
                color: '#888',
                fontWeight: '600'
              }}>
               Stagiaires actifs
              </span>
            </div>
          ))
        )}
      </div>

      {/* --- TABLEAU RÉCAPITULATIF SIMPLE --- */}
      <div className="card">
        <h2 className="card-title">Détails par catégorie</h2>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Type de Stage</th>
                <th style={{ textAlign: 'center' }}>Total des stagiaires</th>
              </tr>
            </thead>
            <tbody>
              {natures.map((n) => (
                <tr key={n.id_nature_stage}>
                  <td><strong>{n.libelle}</strong></td>
                  <td style={{ textAlign: 'center' }}>
                    <span className="badge bg-primary" style={{ padding: '8px 15px', borderRadius: '20px' }}>
                      {n.nombre_stages}
                    </span>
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

export default Natures;