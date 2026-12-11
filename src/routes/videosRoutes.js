const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/requireAuth');
const videosController = require('../controllers/videosController');

// Ruta para obtener todas las categorías
router.get('/categorias', requireAuth, videosController.getAllCategories);
// Rutas para videos
router.get('/', requireAuth, videosController.getAllVideos);
router.get('/:id', requireAuth, videosController.getVideoById);
router.post('', requireAuth, videosController.createVideo);
router.put('/:id', requireAuth, videosController.updateVideo);
router.delete('/:id', requireAuth, videosController.deleteVideo);

// Ruta para obtener videos por categoría
router.get('/categoria/:id_categoria', videosController.getVideosByCategory);


module.exports = router;