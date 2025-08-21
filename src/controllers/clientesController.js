const {
  getAllClientes,
  getAnantaClientes,
  getDashcamClientes,
  getGPSClientes,
  getPymesClientes,
  getClienteById,
  createCliente,
  updateCliente,
  deleteCliente,
  getClienteByPaypalId
} = require('../models/clientesModel');

exports.getAll = async (req, res) => {
  try {
    const clientes = await getAllClientes();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAnantaClientes = async (req, res) => {
  try {
    const clientes = await getAnantaClientes();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getDashcamClientes = async (req, res) => {
  try {
    const clientes = await getDashcamClientes();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getGPSClientes = async (req, res) => {
  try {
    const clientes = await getGPSClientes();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getPymesClientes = async (req, res) => {
  try {
    const clientes = await getPymesClientes();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const cliente = await getClienteById(req.params.id);
    if (!cliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    res.json(cliente);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    // Procesar el campo 'pais' que viene del frontend (ej. "MX") a 'id_pais'
    const id_pais = await getPaisIdByCode(req.body.pais);
    
    const nuevoCliente = await createCliente({
      id_producto: req.body.id_producto, // Valor por defecto 4 si no viene
      id_pais: req.body.id_pais,
      nombre_cliente: req.body.nombre,
      telefono: req.body.telefono,
      correo: req.body.correo,
      empresa: req.body.empresa,
      modulos: req.body.modulos, // Campo JSONB
      fecha_contacto: req.body.fecha_contacto || new Date().toISOString(), // Fecha actual si no viene
      id_estado_contacto: 2, // Valor por defecto 2
      paypal_id: req.body.paypal_id,
      paypal_status: req.body.paypal_status,
      monto_pagado: req.body.monto_pagado
    });
    
    res.status(201).json(nuevoCliente);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const clienteActualizado = await updateCliente(
      req.params.id,
      {
        id_producto: req.body.id_producto,
        id_pais: req.body.id_pais,
        nombre_cliente: req.body.nombre_cliente,
        telefono: req.body.telefono,
        correo: req.body.correo,
        empresa: req.body.empresa,
        modulos: req.body.modulos, // Campo JSONB
        fecha_contacto: req.body.fecha_contacto,
        id_estado_contacto: req.body.id_estado_contacto
      }
    );
    
    if (!clienteActualizado) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    res.json(clienteActualizado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const result = await deleteCliente(req.params.id);
    if (!result || result.rowCount === 0) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



exports.getByPaypalId = async (req, res) => {
  try {
    const cliente = await getClienteByPaypalId(req.params.paypalId);
    if (!cliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    res.json(cliente);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};