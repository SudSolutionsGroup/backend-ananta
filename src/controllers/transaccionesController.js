const TransaccionModel = require('../models/transaccionesModel');

const transaccionesController = {
  async registrarTransaccion(req, res) {
    try {
      const transaccionData = req.body;
      
      const transaccionExistente = await TransaccionModel.findByPaypalId(transaccionData.paypal_id);
      if (transaccionExistente) {
        return res.status(200).json({
          message: 'La transacción ya estaba registrada',
          transaccion: transaccionExistente
        });
      }

      const nuevaTransaccion = await TransaccionModel.create(transaccionData);
      
      res.status(201).json({
        message: 'Transacción registrada con éxito',
        transaccion: nuevaTransaccion
      });
    } catch (error) {
      console.error('Error al registrar transacción:', error);
      res.status(500).json({ 
        error: 'Error al registrar la transacción',
        details: error.message 
      });
    }
  },

  async obtenerTransaccionesCliente(req, res) {
    try {
      const { id_cliente } = req.params;
      const transacciones = await TransaccionModel.findByClienteId(id_cliente);
      
      res.status(200).json(transacciones);
    } catch (error) {
      console.error('Error al obtener transacciones:', error);
      res.status(500).json({ 
        error: 'Error al obtener las transacciones',
        details: error.message 
      });
    }
  },

  async actualizarEstadoTransaccion(req, res) {
    try {
      const { paypal_id } = req.params;
      const { nuevo_estado } = req.body;
      
      const transaccionActualizada = await TransaccionModel.updateStatus(paypal_id, nuevo_estado);
      
      if (!transaccionActualizada) {
        return res.status(404).json({ error: 'Transacción no encontrada' });
      }
      
      res.status(200).json({
        message: 'Estado de transacción actualizado',
        transaccion: transaccionActualizada
      });
    } catch (error) {
      console.error('Error al actualizar estado de transacción:', error);
      res.status(500).json({ 
        error: 'Error al actualizar el estado de la transacción',
        details: error.message 
      });
    }
  },

  async obtenerTodasLasTransacciones(req, res) {
    try {
      const transacciones = await TransaccionModel.getAll();
      res.status(200).json(transacciones);
    } catch (error) {
      console.error('Error al obtener todas las transacciones:', error);
      res.status(500).json({ 
        error: 'Error al obtener todas las transacciones',
        details: error.message 
      });
    }
  }
};

module.exports = transaccionesController;