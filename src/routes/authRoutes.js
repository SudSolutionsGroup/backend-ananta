const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Ruta para login
router.post('/login', authController.login);

// Ruta para registro
router.post('/register', authController.register);

// Ruta para obtener usuarios
router.get('/usuarios', authController.getUsuarios);

// Ruta para eliminar usuario
router.delete('/usuarios/:id', authController.deleteUsuario);

// Ruta para actualizar usuario
router.put('/usuarios/:id', authController.updateUsuario);

// Ruta para cambiar contraseña
router.put('/usuarios/:id/password', authController.updatePassword);

module.exports = router;