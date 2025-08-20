const { Pool } = require('pg');

console.log('Intentando conectar a:', process.env.DB_HOST);
console.log('Usuario:', process.env.DB_USER);

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  ssl: {
    rejectUnauthorized: false
  }
});

// Test connection on startup
pool.connect((err, client, release) => {
  if (err) {
    console.error('Error conectando a la BD:', err);
  } else {
    console.log('✅ Conectado a Supabase correctamente');
    release();
  }
});

module.exports = pool;