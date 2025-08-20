const { Pool } = require('pg');
require('dotenv').config();

// Usa la connection string completa que te proporciona Supabase
const connectionString = process.env.DATABASE_URL || `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_DATABASE}?sslmode=require`;

const pool = new Pool({
  connectionString: connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

// Manejo de errores de conexión
pool.on('error', (err) => {
  console.error('Error inesperado en la pool de conexiones:', err);
  process.exit(-1);
});

module.exports = pool;