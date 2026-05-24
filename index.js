require('dotenv').config();
const express = require('express');
const pool = require('./database');
const authRouter = require('./auth');
const verifierToken = require('./middleware');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes d'authentification
app.use('/auth', authRouter);

// Route protégée — seulement accessible avec un token valide
app.get('/profil', verifierToken, (req, res) => {
  res.json({ message: 'Bienvenue sur ton profil !', user: req.user });
});

// Routes utilisateurs protégées
app.get('/utilisateurs', verifierToken, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM utilisateurs');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
