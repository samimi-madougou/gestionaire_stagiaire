# 🎓 Système de Gestion Intégré des Stagiaires — CERMES Niger

> Une application web full-stack moderne conçue pour centraliser, automatiser et sécuriser le suivi académique et administratif des stagiaires au sein de l'Unité de Recherche et de Formation du CERMES.

---

## 🚀 Fonctionnalités Principales

* **🔐 Authentification Intégrée :** Portail de connexion sécurisé filtrant l'accès au tableau de bord selon les rôles (Administrateur, Gestionnaire).
* **📊 Tableau de Bord Dynamique :** Indicateurs clés en temps réel (stagiaires actifs, types de contrats, alertes de fin de stage).
* **👥 Gestion des Stagiaires & Contrats :** Annuaire complet avec filtres multicritères, suivi des diplômes, et gestion des natures de stages.
* **⏳ Suivi des Renouvellements :** Historique complet des reconductions de contrats et des prolongations de stages.
* **📋 Module Intelligent des Conventions :** * Formulaire d'édition guidée avec auto-complétion des données.
  * Registre centralisé pour le suivi des signatures, des unités de recherche rattachées et des maîtres de stage.

---

## 🛠️ Architecture Technique

L'application repose sur une architecture découplée performante (Client/Serveur) :

### Frontend
* **React.js** — Interface utilisateur dynamique, modulaire et réactive.
* **Axios** — Client HTTP pour consommer les endpoints de l'API REST.
* **CSS3** — Design sur-mesure aux couleurs institutionnelles (Vert et Bleu du CERMES), entièrement adapté aux contraintes de navigation.

### Backend & Base de Données
* **Node.js & Express** — Serveur applicatif léger, rapide et modulaire.
* **MySQL** — Base de données relationnelle optimisée avec contraintes d'intégrité (clés étrangères) et requêtes complexes (`JOIN`).

---

## 📦 Structure du Projet

```text
gestion-stagiaire/
├── backend/
│   ├── config/          # Connexion à la base de données MySQL
│   ├── routes/          # Endpoints de l'API (auth, conventions, stagiaires...)
│   └── server.js        # Point d'entrée du serveur Node
└── frontend/
    ├── src/
    │   ├── assets/      # Logos et identité visuelle du CERMES
    │   ├── pages/       # Vues de l'application (Dashboard, Login, Stagiaires...)
    │   ├── App.js       # Gestion des sessions (auth) et des vues dynamiques
    │   └── index.js     # Point d'entrée de l'application React
