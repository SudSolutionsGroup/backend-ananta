const pool = require('../config/db');

const getClientesStats = async () => {
  const { rows } = await pool.query(`
    SELECT 
      (SELECT COUNT(*) FROM clientes) as total_clientes,
      (SELECT COUNT(*) FROM clientes WHERE id_estado_contacto = 1) as contactados,
      (SELECT COUNT(*) FROM clientes WHERE id_estado_contacto = 2) as no_contactados,
      (SELECT COUNT(*) FROM clientes WHERE id_estado_contacto = 3) as pendientes,
      (SELECT COUNT(*) FROM transacciones_paypal) as total_transacciones
  `);
  return rows[0];
};

const getSumaTransacciones = async () => {
  const { rows } = await pool.query(`
    SELECT SUM(monto) AS total FROM transacciones_paypal;
  `);
  return rows[0];
};

// En tu archivo de endpoints (controllers o similar)
const getClientesPorProducto = async () => {
  const { rows } = await pool.query(`
    SELECT 
      p.id_producto,
      p.nombre_producto,
      COUNT(c.id_cliente) as total_clientes
    FROM productos p
    LEFT JOIN clientes c ON p.id_producto = c.id_producto
    GROUP BY p.id_producto, p.nombre_producto
    ORDER BY p.id_producto;
  `);
  return rows;
};

module.exports = {
  getClientesStats,
  getSumaTransacciones,
  getClientesPorProducto
};