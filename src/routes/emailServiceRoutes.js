const express = require('express');
const router = express.Router();
const {
  enviarCorreoConfirmacionContacto,
  enviarCorreoNotificacionContactoAdmin,
  enviarCorreoPersonalizado,
  enviarCorreoConfirmacionCompra,
  enviarCorreoNotificacionCompraAdmin // ← Añade esta importación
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
 * @route POST /api/compras/enviar-confirmacion-compra
 * @desc Envía correo de confirmación al cliente por compra
 * @access Public
 */
router.post('/enviar-confirmacion-compra', enviarCorreoConfirmacionCompra);

/**
 * @route POST /api/compras/enviar-notificacion-admin
 * @desc Envía notificación al administrador sobre nueva compra
 * @access Private
 */
router.post('/enviar-notificacion-compra-admin', enviarCorreoNotificacionCompraAdmin); // ← Añade esta nueva ruta

module.exports = router;