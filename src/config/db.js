const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: 'db.vkbrtxpbapdqkfqqkpwq.supabase.co',
  port: 5432,
  user: 'postgres',
  password: process.env.DB_PASSWORD,
  database: 'postgres',
  ssl: {
    rejectUnauthorized: false // Esto es REQUERIDO para Supabase
  }
});

module.exports = pool;