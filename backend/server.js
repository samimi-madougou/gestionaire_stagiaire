const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const db = require('./config/database'); // Import de la base de données

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middlewares ---
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// --- Imports des Routes ---
const stagiaireRoutes = require('./routes/stagiaires');
const stageRoutes = require('./routes/stages');

// ON GARDE LE NOM DE TON FICHIER RÉEL : types.js
const typeStagiaireRoutes = require('./routes/types'); 

const natureRoutes = require('./routes/natures');
const dashboardRoutes = require("./routes/dashboard");

const renouvellementRoute = require('./routes/renouvellement');
app.use('/api/renouvellements', renouvellementRoute); 
const convention = require('./routes/convention');
app.use('/api/convention',convention);

// --- Configuration des Routes principales ---
app.use('/api/stagiaire', stagiaireRoutes);
app.use('/api/stage', stageRoutes);

// On lie l'URL '/api/type-stagiaire' au fichier 'routes/types.js'
app.use('/api/type-stagiaire', typeStagiaireRoutes); 

app.use('/api/nature', natureRoutes);
app.use("/api/dashboard", dashboardRoutes);

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// --- Route de test ---
app.get('/', (req, res) => {
  res.json({ message: '🚀 API Gestion Stagiaires - Serveur opérationnel' });
});

// --- Gestion des erreurs 404 ---
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

// --- Démarrage du serveur ---
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📂 Route Types liée au fichier : routes/types.js`);
});