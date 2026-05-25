require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

const initialiserDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(200) NOT NULL
      );
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS utilisateurs (
        id SERIAL PRIMARY KEY,
        nom VARCHAR(100) NOT NULL,
        ville VARCHAR(100) NOT NULL
      );
    `);
    console.log('Tables créées ou déjà existantes ✅');
 } catch (err) {
    console.error('Erreur initialisation DB :', err);
    console.error('DATABASE_URL reçue :', process.env.DATABASE_URL);
}
};

initialiserDB();

module.exports = pool;
