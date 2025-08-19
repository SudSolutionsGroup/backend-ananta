const pool = require('../config/db');

class TransaccionModel {
  static async create(transaccionData) {
    const {
      paypal_id,
      id_cliente,
      estado,
      monto,
      moneda,
      correo_pagador,
      nombre_pagador,
      detalles_transaccion,
      fecha_creacion,
      fecha_actualizacion
    } = transaccionData;

    const query = `
      INSERT INTO transacciones_paypal (
        paypal_id, 
        id_cliente, 
        estado, 
        monto, 
        moneda, 
        correo_pagador, 
        nombre_pagador, 
        detalles_transaccion, 
        fecha_creacion, 
        fecha_actualizacion
      ) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *;
    `;

    const values = [
      paypal_id,
      id_cliente,
      estado,
      monto,
      moneda,
      correo_pagador,
      nombre_pagador,
      detalles_transaccion,
      fecha_creacion || new Date(),
      fecha_actualizacion || new Date()
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  static async findByPaypalId(paypal_id) {
    const query = 'SELECT * FROM transacciones_paypal WHERE paypal_id = $1';
    const { rows } = await pool.query(query, [paypal_id]);
    return rows[0];
  }

  static async findByClienteId(id_cliente) {
    const query = `SELECT t.*, nombre_cliente FROM transacciones_paypal t
    JOIN clientes c ON t.id_cliente = c.id_cliente
     WHERE t.id_cliente = $1 ORDER BY fecha_creacion DESC`;
    const { rows } = await pool.query(query, [id_cliente]);
    return rows;
  }

  static async updateStatus(paypal_id, nuevo_estado) {
    const query = `
      UPDATE transacciones_paypal 
      SET estado = $1, fecha_actualizacion = $2 
      WHERE paypal_id = $3
      RETURNING *;
    `;
    const { rows } = await pool.query(query, [nuevo_estado, new Date(), paypal_id]);
    return rows[0];
  }

  static async getAll() {
    const query = `SELECT t.*, nombre_cliente 
    FROM transacciones_paypal t
    JOIN clientes c ON c.id_cliente = t.id_cliente
    ORDER BY fecha_creacion DESC`;
    const { rows } = await pool.query(query);
    return rows;
  }
}

module.exports = TransaccionModel;