const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Crear la tabla (ejecutar una sola vez)
const createEmailTrackingTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS email_tracking (
      id SERIAL PRIMARY KEY,
      email_id UUID UNIQUE NOT NULL,
      destinatario VARCHAR(255) NOT NULL,
      tipo VARCHAR(100) NOT NULL,
      enviado_el TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      abierto_el TIMESTAMP NULL,
      contador_aperturas INTEGER DEFAULT 0,
      estado VARCHAR(20) DEFAULT 'enviado'
    )
  `;
  
  try {
    await pool.query(query);
    console.log('Tabla email_tracking creada/verificada');
  } catch (error) {
    console.error('Error creando tabla:', error);
  }
};

// Llamar para crear la tabla al iniciar
createEmailTrackingTable();

// Guardar registro de email enviado
const guardarRegistroEmail = async (emailId, destinatario, tipo) => {
  const query = `
    INSERT INTO email_tracking (email_id, destinatario, tipo)
    VALUES ($1, $2, $3)
    ON CONFLICT (email_id) DO NOTHING
  `;
  
  try {
    await pool.query(query, [emailId, destinatario, tipo]);
  } catch (error) {
    console.error('Error guardando registro email:', error);
  }
};

// Registrar apertura de email
const registrarAperturaEmail = async (emailId) => {
  const query = `
    UPDATE email_tracking 
    SET 
      abierto_el = COALESCE(abierto_el, CURRENT_TIMESTAMP),
      contador_aperturas = contador_aperturas + 1,
      estado = 'abierto'
    WHERE email_id = $1
    RETURNING *
  `;
  
  try {
    const result = await pool.query(query, [emailId]);
    return result.rows[0];
  } catch (error) {
    console.error('Error registrando apertura:', error);
    return null;
  }
};

// Obtener estadísticas de email
const obtenerEstadisticasEmail = async (emailId) => {
  const query = 'SELECT * FROM email_tracking WHERE email_id = $1';
  
  try {
    const result = await pool.query(query, [emailId]);
    return result.rows[0];
  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    return null;
  }
};

module.exports = {
  pool,
  guardarRegistroEmail,
  registrarAperturaEmail,
  obtenerEstadisticasEmail
};