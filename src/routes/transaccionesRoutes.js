const express = require('express');
const router = express.Router();
const transaccionesController = require('../controllers/transaccionesController');

// Registrar una nueva transacción
router.post('/', transaccionesController.registrarTransaccion);

// Obtener todas las transacciones
router.get('/', transaccionesController.obtenerTodasLasTransacciones);

// Obtener transacciones por cliente_id
router.get('/cliente/:id_cliente', transaccionesController.obtenerTransaccionesCliente);

// Actualizar estado de una transacción
router.put('/:paypal_id/estado', transaccionesController.actualizarEstadoTransaccion);

module.exports = router;