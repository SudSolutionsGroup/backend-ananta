const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/requireAuth');
const authController = require('../controllers/authController');

// Ruta para login
router.post('/login', authController.login);

// Ruta para registro
router.post('/register', requireAuth, authController.register);

// Ruta para obtener usuarios
router.get('/usuarios', requireAuth, authController.getUsuarios);

// Ruta para eliminar usuario
router.delete('/usuarios/:id', requireAuth, authController.deleteUsuario);

// Ruta para actualizar usuario
router.put('/usuarios/:id', requireAuth, authController.updateUsuario);

// Ruta para cambiar contraseña
router.put('/usuarios/:id/password', requireAuth, authController.updatePassword);

module.exports = router;