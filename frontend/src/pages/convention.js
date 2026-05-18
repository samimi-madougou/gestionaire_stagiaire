import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

const ConventionForm = () => {
    const [stagiaires, setStagiaires] = useState([]);
    const [formData, setFormData] = useState({
        id_stagiaire: '',
        numero_convention: '',
        civilite: 'Mlle',
        titre_diplome: '',
        unite_recherche: '',
        responsable_nom: '',
        responsable_titre: '',
        telephone_stagiaire: '',
        email_stagiaire: '',
        date_signature: '',
        date_debut_stage: '',
        date_fin_stage: '',
        duree_mois: 3
    });

    // CHARGEMENT INITIAL : On récupère les stagiaires depuis l'API
    useEffect(() => {
        axios.get('http://localhost:5000/api/convention/stagiaires-list')
            .then(res => {
                setStagiaires(res.data);
            })
            .catch(err => console.error("Erreur de chargement:", err));
    }, []);

    const handleStagiaireChange = (e) => {
        const idSelected = e.target.value;
        const selected = stagiaires.find(s => s.id_stagiaire === parseInt(idSelected));

        if (selected) {
            setFormData({
                ...formData,
                id_stagiaire: idSelected,
                telephone_stagiaire: selected.telephone || '', 
                email_stagiaire: selected.email || ''
            });
        } else {
            setFormData({ ...formData, id_stagiaire: idSelected });
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/convention/add', formData);
            alert("Convention enregistrée avec succès !");
        } catch (err) {
            alert("Erreur lors de l'enregistrement");
        }
    };

    return (
        <div className="main-content">
            <div className="page-header">
                <h1 className="page-title">Nouvelle Convention</h1>
            </div>

            <div className="card">
                <h2 className="card-title">Informations de la Convention</h2>
                <form onSubmit={handleSubmit}>
                    
                    <div className="form-group">
                        <label className="form-label">Numéro de Convention</label>
                        <input 
                            type="text" name="numero_convention" className="form-input"
                            placeholder="Ex: 05/26/DG/DAAF/GRH/UB"
                            onChange={handleChange} required 
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Sélectionner le Stagiaire</label>
                            <select name="id_stagiaire" className="form-select" onChange={handleStagiaireChange} required>
                                <option value="">-- Choisir dans la liste --</option>
                                {stagiaires.map(s => (
                                    <option key={s.id_stagiaire} value={s.id_stagiaire}>
                                        {s.nom} {s.prenom}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Civilité</label>
                            <select name="civilite" className="form-select" onChange={handleChange}>
                                <option value="Mlle">Mlle</option>
                                <option value="M.">M.</option>
                                <option value="Mme">Mme</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Diplôme / Spécialité</label>
                        <input type="text" name="titre_diplome" className="form-input" placeholder="ex: Master en Épidémiologie" onChange={handleChange} />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Téléphone</label>
                            <input type="text" name="telephone_stagiaire" className="form-input" value={formData.telephone_stagiaire} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input type="email" name="email_stagiaire" className="form-input" value={formData.email_stagiaire} onChange={handleChange} />
                        </div>
                    </div>

                    <h2 className="card-title" style={{marginTop: '2rem'}}>Encadrement & Période</h2>
                    
                    <div className="form-group">
                        <label className="form-label">Unité de Recherche</label>
                        <input type="text" name="unite_recherche" className="form-input" placeholder="ex: UESEC" onChange={handleChange} />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Nom du Responsable (Tuteur)</label>
                            <input type="text" name="responsable_nom" className="form-input" placeholder="Dr ..." onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Titre du Responsable</label>
                            <input type="text" name="responsable_titre" className="form-input" placeholder="Chef de l'unité..." onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Date Début</label>
                            <input type="date" name="date_debut_stage" className="form-input" onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Date Fin</label>
                            <input type="date" name="date_fin_stage" className="form-input" onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Durée (mois)</label>
                            <input type="number" name="duree_mois" className="form-input" value={formData.duree_mois} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Date de Signature</label>
                            <input type="date" name="date_signature" className="form-input" onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary btn-block">
                            Enregistrer la Convention
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ConventionForm;