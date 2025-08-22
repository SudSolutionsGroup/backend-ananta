const express = require('express');
const router = express.Router();
const clientesController = require('../controllers/clientesController');

router.get('/', clientesController.getAll);
router.get('/ananta', clientesController.getAnantaClientes);
router.get('/dashcam', clientesController.getDashcamClientes);
router.get('/GPS', clientesController.getGPSClientes);
router.get('/pymes', clientesController.getPymesClientes);
router.get('/:id', clientesController.getById);
router.get('/paypal/:paypalId', clientesController.getByPaypalId); // ← CORREGIDO: con parámetro
router.post('/', clientesController.create);
router.put('/:id', clientesController.update);
router.delete('/:id', clientesController.delete);
router.get('/uuid/:uuid', clientesController.getByUuid);

module.exports = router;