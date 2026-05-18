import React, { useState } from 'react';
import './App.css';
import logo from './assets/logo_cermes.png';

// Importer les pages
import Dashboard from './pages/dashboard';
import Stagiaires from './pages/stagiaires';
import Stages from './pages/stages';
import Types from './pages/types';
import Natures from './pages/natures';
import Renouvellements from './pages/renouvellements';
import Convention from './pages/convention';
import ListeConvention from './pages/liste_convention';
import Login from './pages/login';

// --- COMPOSANT NAVBAR ---
function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <img src={logo} alt="CERMES Niger" className="navbar-logo" />
        <span>Gestion des Stagiaires</span>
      </div>
      
      <div className="navbar-user">
        <div className="user-info">
          {/* Affiche le nom de l'utilisateur connecté */}
          <div className="user-name">{user.prenom} {user.nom}</div>
          <div className="user-role">{user.role || 'Administrateur'}</div>
        </div>
        <button className="btn-logout" onClick={onLogout}>Déconnexion</button>
      </div>
    </nav>
  );
}

// --- COMPOSANT SIDEBAR ---
function Sidebar({ currentPage, onNavigate }) {
  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord' },
    { id: 'stagiaires', label: 'Stagiaires' },
    { id: 'stages', label: 'Stages' },
    { id: 'types', label: 'Types de Stagiaires' },
    { id: 'natures', label: 'Natures de Stage' },
    { id: 'renouvellements', label: 'Renouvellements' },
    { id: 'convention', label: 'Conventions' },
    { id: 'liste_convention', label: 'Liste des Conventions' },
  ];

  return (
    <aside className="sidebar">
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.id} className="sidebar-item">
            <a 
              href={`#${item.id}`} 
              className={`sidebar-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); onNavigate(item.id); }}
            >
               {item.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

// --- APPLICATION PRINCIPALE ---
function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [user, setUser] = useState(null); // null signifie "non connecté"

  // Gestion de la connexion
  const handleLogin = (userData) => {
    setUser(userData);
  };

  // Gestion de la déconnexion
  const handleLogout = () => {
    if (window.confirm('Voulez-vous vraiment vous déconnecter ?')) {
      setUser(null);
      setCurrentPage('dashboard'); // Reset à la page d'accueil pour la prochaine connexion
    }
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  // Rendu dynamique des pages
  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'stagiaires': return <Stagiaires />;
      case 'stages': return <Stages />;
      case 'types': return <Types />;
      case 'natures': return <Natures />;
      case 'renouvellements': return <Renouvellements />;
      case 'convention': return <Convention />;
      case 'liste_convention': return <ListeConvention />;
      default: return <Dashboard />;
    }
  };

  // 1. SI L'UTILISATEUR N'EST PAS CONNECTÉ -> AFFICHER LOGIN
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  // 2. SI L'UTILISATEUR EST CONNECTÉ -> AFFICHER L'APP
  return (
    <div className="App">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="app-container">
        <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />
        <main className="main-content">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;