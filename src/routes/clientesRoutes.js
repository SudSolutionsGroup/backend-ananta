const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/requireAuth');
const filtroRobots = require('../middleware/filtroRobots');
const clientesController = require('../controllers/clientesController');

// Públicas (las usa la página): crear contacto, consultar por uuid o por pago de PayPal.
// Todo lo demás es del dashboard y pide sesión.
router.get('/', requireAuth, clientesController.getAll);
router.get('/ananta', requireAuth, clientesController.getAnantaClientes);
router.get('/dashcam', requireAuth, clientesController.getDashcamClientes);
router.get('/GPS', requireAuth, clientesController.getGPSClientes);
router.get('/pymes', requireAuth, clientesController.getPymesClientes);
router.get('/:id', requireAuth, clientesController.getById);
router.get('/paypal/:paypalId', clientesController.getByPaypalId); // ← CORREGIDO: con parámetro
router.post('/', filtroRobots, clientesController.create);
router.put('/:id', requireAuth, clientesController.update);
router.delete('/:id', requireAuth, clientesController.delete);
router.get('/uuid/:uuid', clientesController.getByUuid);

module.exports = router;