import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../App.css';

const ListeConvention = () => {
    const [conventions, setConventions] = useState([]);

    useEffect(() => {
        const loadConventions = async () => {
            try {
                // On pointe vers la route qu'on vient de créer
                const res = await axios.get('http://localhost:5000/api/convention/all'); 
                setConventions(res.data);
            } catch (err) {
                console.error("Erreur lors du chargement :", err);
            }
        };
        loadConventions();
    }, []);

    return (
        <div className="main-content">
            <div className="page-header">
                <h1 className="page-title">Liste des Conventions Enregistrées</h1>
            </div>

            <div className="card">
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>N° Convention</th>
                                <th>Stagiaire</th>
                                <th>Unité de Recherche</th>
                                <th>Responsable</th>
                                <th>Dates du Stage</th>
                                <th>Signée le</th>
                            </tr>
                        </thead>
                        <tbody>
                            {conventions.length === 0 ? (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>
                                        Aucune donnée disponible
                                    </td>
                                </tr>
                            ) : (
                                conventions.map((item, index) => (
                                    <tr key={index}>
                                        <td style={{fontWeight: 'bold'}}>{item.numero_convention}</td>
                                        <td>{item.nom} {item.prenom}</td>
                                        <td>{item.unite_recherche}</td>
                                        <td>{item.responsable_nom}</td>
                                        <td>
                                            Du {new Date(item.date_debut_stage).toLocaleDateString('fr-FR')} <br/>
                                            au {new Date(item.date_fin_stage).toLocaleDateString('fr-FR')}
                                        </td>
                                        <td>{new Date(item.date_signature).toLocaleDateString('fr-FR')}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ListeConvention;