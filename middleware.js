require('dotenv').config();
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET;

const verifierToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  console.log('Header reçu :', authHeader);

  if (!authHeader) {
    return res.status(401).json({ message: 'Accès refusé — token manquant' });
  }

  const token = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7)
    : authHeader;

  console.log('Token extrait :', token);
  console.log('Longueur token :', token.length);

  try {
    const decoded = jwt.verify(token, SECRET);
    console.log('Token décodé :', decoded);
    req.user = decoded;
    next();
  } catch (err) {
    console.log('Erreur JWT :', err.message);
    console.log('Token brut :', JSON.stringify(token));
    res.status(403).json({ message: 'Token invalide ou expiré' });
  }
};

module.exports = verifierToken;
