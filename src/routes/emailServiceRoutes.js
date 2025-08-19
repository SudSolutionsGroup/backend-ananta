const express = require('express');
const router = express.Router();
const {
  enviarCorreoConfirmacionContacto,
  enviarCorreoNotificacionContactoAdmin,
  enviarCorreoPersonalizado,
  enviarCorreoConfirmacionCompra
} = require('../controllers/emailService');

/**
 * @route POST /api/contacto/enviar-confirmacion
 * @desc Envía correo de confirmación al cliente
 * @access Public
 */
router.post('/enviar-confirmacion', enviarCorreoConfirmacionContacto);

/**
 * @route POST /api/contacto/enviar-notificacion-admin
 * @desc Envía notificación al administrador sobre nuevo contacto
 * @access Private
 */
router.post('/enviar-notificacion-admin', enviarCorreoNotificacionContactoAdmin);

/**
 * @route POST /api/email/send
 * @desc Envía correo personalizado desde el panel de administración
 * @access Private
 */
router.post('/send', enviarCorreoPersonalizado);

/**
 * @route POST /api/contacto/enviar-confirmacion
 * @desc Envía correo de confirmación al cliente
 * @access Public
 */
router.post('/enviar-confirmacion-compra', enviarCorreoConfirmacionCompra);


module.exports = router;