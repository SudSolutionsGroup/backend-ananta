const { v4: uuidv4 } = require('uuid');
const pool = require('../config/db');

const getAllClientes = async () => {
  const { rows } = await pool.query(`
    SELECT 
      c.*,
      p.nombre_producto,
      pa.nombre_pais,
      ec.nombre_estado_contacto,
      e.opened_at
    FROM clientes c
    JOIN productos p ON c.id_producto = p.id_producto
    JOIN paises pa ON c.id_pais = pa.id_pais
    JOIN estado_contacto ec ON c.id_estado_contacto = ec.id_estado_contacto
    JOIN email_tracking e ON c.id_cliente = e.cliente_id
  `);
  return rows;
};

const getAnantaClientes = async () => {
  const { rows } = await pool.query(`
    SELECT 
      c.*,
      p.nombre_producto,
      pa.nombre_pais,
      ec.nombre_estado_contacto
    FROM clientes c
    JOIN productos p ON c.id_producto = p.id_producto
    JOIN paises pa ON c.id_pais = pa.id_pais
    JOIN estado_contacto ec ON c.id_estado_contacto = ec.id_estado_contacto
	WHERE c.id_producto =1
  `);
  return rows;
};

const getDashcamClientes = async () => {
  const { rows } = await pool.query(`
    SELECT 
      c.*,
      p.nombre_producto,
      pa.nombre_pais,
      ec.nombre_estado_contacto
    FROM clientes c
    JOIN productos p ON c.id_producto = p.id_producto
    JOIN paises pa ON c.id_pais = pa.id_pais
    JOIN estado_contacto ec ON c.id_estado_contacto = ec.id_estado_contacto
	WHERE c.id_producto =2
  `);
  return rows;
};
const getGPSClientes = async () => {
  const { rows } = await pool.query(`
    SELECT 
      c.*,
      p.nombre_producto,
      pa.nombre_pais,
      ec.nombre_estado_contacto
    FROM clientes c
    JOIN productos p ON c.id_producto = p.id_producto
    JOIN paises pa ON c.id_pais = pa.id_pais
    JOIN estado_contacto ec ON c.id_estado_contacto = ec.id_estado_contacto
	WHERE c.id_producto =3
  `);
  return rows;
};
const getPymesClientes = async () => {
  const { rows } = await pool.query(`
    SELECT 
      c.*,
      p.nombre_producto,
      pa.nombre_pais,
      ec.nombre_estado_contacto
    FROM clientes c
    JOIN productos p ON c.id_producto = p.id_producto
    JOIN paises pa ON c.id_pais = pa.id_pais
    JOIN estado_contacto ec ON c.id_estado_contacto = ec.id_estado_contacto
	WHERE c.id_producto =4
  `);
  return rows;
};

const getClienteById = async (id) => {
  const { rows } = await pool.query(`
    SELECT 
      c.*,
      p.nombre_producto,
      pa.nombre_pais,
      ec.nombre_estado_contacto,
      e.*,
      e.opened_at
    FROM clientes c
    JOIN productos p ON c.id_producto = p.id_producto
    JOIN paises pa ON c.id_pais = pa.id_pais
    JOIN estado_contacto ec ON c.id_estado_contacto = ec.id_estado_contacto
    JOIN email_tracking e ON c.id_cliente = e.cliente_id
    WHERE id_cliente = $1
  `, [id]);
  return rows[0];
};

const createCliente = async (clienteData) => {
  const uuid = uuidv4();

  const query = {
    text: `
      INSERT INTO clientes(
        id_producto, 
        id_pais, 
        nombre_cliente, 
        telefono, 
        correo, 
        empresa, 
        modulos, 
        fecha_contacto, 
        id_estado_contacto,
        paypal_id,
        paypal_status,
        monto_pagado, 
        mensaje,  
        uuid
      ) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) 
      RETURNING *
    `,
    values: [
      clienteData.id_producto || 4,
      clienteData.id_pais,
      clienteData.nombre_cliente,
      clienteData.telefono,
      clienteData.correo,
      clienteData.empresa,
      JSON.stringify(clienteData.modulos || []),
      clienteData.fecha_contacto || new Date().toISOString(),
      clienteData.id_estado_contacto || 2,
      clienteData.paypal_id,
      clienteData.paypal_status,
      clienteData.monto_pagado,  // Ahora en posición $12 (numérico)
      clienteData.mensaje,       // Ahora en posición $13 (texto)
      uuid                       // $14
    ]
  };

  const { rows } = await pool.query(query);
  return rows[0];
};

const getClienteByUuid = async (uuid) => {
  const { rows } = await pool.query(`
    SELECT 
      c.*,
      p.nombre_producto,
      pa.nombre_pais,
      ec.nombre_estado_contacto
    FROM clientes c
    JOIN productos p ON c.id_producto = p.id_producto
    JOIN paises pa ON c.id_pais = pa.id_pais
    JOIN estado_contacto ec ON c.id_estado_contacto = ec.id_estado_contacto
    WHERE c.uuid = $1
  `, [uuid]);
  return rows[0];
};

const updateCliente = async (id, updates) => {
  // Campos válidos incluyendo los nuevos
  const validFields = [
    'id_producto', 'id_pais', 'nombre_cliente', 'telefono', 
    'correo', 'empresa', 'modulos', 'fecha_contacto', 'id_estado_contacto'
  ];
  
  const fieldsToUpdate = {};
  
  // Filtrar solo los campos válidos que tienen valor
  for (const key in updates) {
    if (validFields.includes(key) && updates[key] !== undefined) {
      // Convertir módulos a JSON string si existe
      fieldsToUpdate[key] = key === 'modulos' 
        ? JSON.stringify(updates[key]) 
        : updates[key];
    }
  }

  if (Object.keys(fieldsToUpdate).length === 0) {
    throw new Error('No se proporcionaron campos válidos para actualizar');
  }

  // Construir la consulta SQL dinámicamente
  const setClause = Object.keys(fieldsToUpdate)
    .map((key, index) => `${key} = $${index + 1}`)
    .join(', ');

  const values = Object.values(fieldsToUpdate);
  values.push(id); // El ID va al final

  const query = {
    text: `UPDATE clientes SET ${setClause} WHERE id_cliente = $${values.length} RETURNING *`,
    values: values
  };

  const { rows } = await pool.query(query);
  return rows[0];
};

const deleteCliente = async (id) => {
  const result = await pool.query('DELETE FROM clientes WHERE id_cliente = $1', [id]);
  return result;
};

const getClienteByPaypalId = async (paypalId) => {
  const { rows } = await pool.query(`
    SELECT 
      c.*,
      p.nombre_producto,
      pa.nombre_pais,
      ec.nombre_estado_contacto
    FROM clientes c
    JOIN productos p ON c.id_producto = p.id_producto
    JOIN paises pa ON c.id_pais = pa.id_pais
    JOIN estado_contacto ec ON c.id_estado_contacto = ec.id_estado_contacto
    WHERE c.paypal_id = $1
  `, [paypalId]);
  return rows[0];
};


module.exports = {
  getAllClientes,
  getAnantaClientes,
  getDashcamClientes,
  getGPSClientes,
  getPymesClientes,
  getClienteById,
  createCliente,
  updateCliente,
  deleteCliente,
  getClienteByPaypalId,
  getClienteByUuid,
  createCliente
};