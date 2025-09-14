const pool = require('../config/db');

// Crear tabla de tracking (ejecutar una sola vez)
const createEmailTrackingTable = async () => {
  try {
    const query = `
      CREATE TABLE IF NOT EXISTS email_tracking (
        id SERIAL PRIMARY KEY,
        email_id VARCHAR(255) NOT NULL,
        recipient_email VARCHAR(255) NOT NULL,
        subject TEXT,
        sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        opened_at TIMESTAMP NULL,
        opened_count INTEGER DEFAULT 0,
        user_agent TEXT,
        ip_address VARCHAR(45),
        cliente_id INTEGER,
        tracking_pixel_url VARCHAR(500) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      
      CREATE INDEX IF NOT EXISTS idx_email_tracking_email_id ON email_tracking(email_id);
      CREATE INDEX IF NOT EXISTS idx_email_tracking_recipient ON email_tracking(recipient_email);
    `;
    await pool.query(query);
    console.log('Tabla email_tracking creada/existe');
  } catch (error) {
    console.error('Error creando tabla email_tracking:', error);
  }
};

// Inicializar la tabla
createEmailTrackingTable();

// Registrar envío de email
exports.registrarEnvioEmail = async (emailData) => {
  try {
    const { email_id, recipient_email, subject, cliente_id, tracking_pixel_url } = emailData;
    
    const query = `
      INSERT INTO email_tracking (email_id, recipient_email, subject, cliente_id, tracking_pixel_url)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    
    const values = [email_id, recipient_email, subject, cliente_id, tracking_pixel_url];
    const result = await pool.query(query, values);
    return result.rows[0];
  } catch (error) {
    console.error('Error registrando envío de email:', error);
    throw error;
  }
};

// Registrar apertura de email
exports.registrarAperturaEmail = async (email_id, user_agent, ip_address) => {
  try {
    const query = `
      UPDATE email_tracking 
      SET opened_at = CASE WHEN opened_at IS NULL THEN CURRENT_TIMESTAMP ELSE opened_at END,
          opened_count = opened_count + 1,
          user_agent = COALESCE(user_agent, $2),
          ip_address = COALESCE(ip_address, $3)
      WHERE email_id = $1
      RETURNING *
    `;
    
    const values = [email_id, user_agent, ip_address];
    const result = await pool.query(query, values);
    return result.rows[0];
  } catch (error) {
    console.error('Error registrando apertura de email:', error);
    throw error;
  }
};

// Obtener estadísticas de tracking
exports.obtenerEstadisticasEmail = async (email_id = null) => {
  try {
    let query = `
      SELECT 
        COUNT(*) as total_enviados,
        COUNT(opened_at) as total_abiertos,
        ROUND(COUNT(opened_at) * 100.0 / NULLIF(COUNT(*), 0), 2) as tasa_apertura,
        AVG(opened_count) as promedio_aperturas
      FROM email_tracking
    `;
    
    const values = [];
    
    if (email_id) {
      query += ` WHERE email_id = $1`;
      values.push(email_id);
    }
    
    const result = await pool.query(query, values);
    return result.rows[0];
  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    throw error;
  }
};

// Obtener tracking por email específico
exports.obtenerTrackingPorEmail = async (email_id) => {
  try {
    const query = `
      SELECT * FROM email_tracking 
      WHERE email_id = $1 
      ORDER BY sent_at DESC
    `;
    
    const result = await pool.query(query, [email_id]);
    return result.rows;
  } catch (error) {
    console.error('Error obteniendo tracking por email:', error);
    throw error;
  }
};