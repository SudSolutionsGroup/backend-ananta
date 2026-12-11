const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/requireAuth');
const transaccionesController = require('../controllers/transaccionesController');

// Registrar una nueva transacción
router.post('/', transaccionesController.registrarTransaccion);

// Obtener todas las transacciones
router.get('/', requireAuth, transaccionesController.obtenerTodasLasTransacciones);

// Obtener transacciones por cliente_id
router.get('/cliente/:id_cliente', requireAuth, transaccionesController.obtenerTransaccionesCliente);

// Actualizar estado de una transacción
router.put('/:paypal_id/estado', requireAuth, transaccionesController.actualizarEstadoTransaccion);

module.exports = router;