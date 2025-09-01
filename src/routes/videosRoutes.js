const express = require('express');
const router = express.Router();
const videosController = require('../controllers/videosController');

// Ruta para obtener todas las categorías
router.get('/categorias', videosController.getAllCategories);
// Rutas para videos
router.get('/', videosController.getAllVideos);
router.get('/:id', videosController.getVideoById);
router.post('', videosController.createVideo);
router.put('/:id', videosController.updateVideo);
router.delete('/:id', videosController.deleteVideo);

// Ruta para obtener videos por categoría
router.get('/categoria/:id_categoria', videosController.getVideosByCategory);


module.exports = router;