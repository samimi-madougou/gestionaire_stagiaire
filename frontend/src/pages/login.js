import React, { useState } from 'react';
import axios from 'axios';
import logo from '../assets/logo_cermes.png';

const Login = ({ onLogin }) => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Appel vers ton API d'authentification
            const res = await axios.post('http://localhost:5000/api/auth/login', credentials);
            if (res.data.success) {
                onLogin(res.data.user);
            }
        } catch (err) {
            setError('Nom d\'utilisateur ou mot de passe incorrect.');
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-box">
                <img src={logo} alt="CERMES Logo" className="login-view-logo" />
                <h1 className="login-welcome-title">Bienvenue</h1>
                <p className="login-welcome-text">
                    Système de Gestion des Stagiaires <br/>
                    <span>CERMES</span>
                </p>
                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Identifiant</label>
                        <input 
                            type="text" name="username" className="form-input" 
                            placeholder="Votre nom d'utilisateur" onChange={handleChange} required 
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Mot de passe</label>
                        <input 
                            type="password" name="password" className="form-input" 
                            placeholder="••••••••" onChange={handleChange} required 
                        />
                    </div>
                    {error && <div className="alert alert-error" style={{fontSize: '0.8rem'}}>{error}</div>}
                    <button type="submit" className="btn btn-primary btn-block">Connecter</button>
                </form>
                
            </div>
        </div>
    );
};
//<div className="login-footer">© 2026 CERMES Niger - Tous droits réservés</div>
export default Login;