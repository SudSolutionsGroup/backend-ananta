const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/requireAuth');
const {
  enviarCorreoConfirmacionContacto,
  enviarCorreoNotificacionContactoAdmin,
  enviarCorreoPersonalizado,
  enviarCorreoConfirmacionCompra,
  enviarCorreoNotificacionCompraAdmin,
  enviarCorreoHTMLPersonalizado, // ← Añade esta importación
  trackEmailApertura
} = require('../controllers/emailService'); // Asegúrate de que este path sea correcto
const { obtenerEstadisticasTracking, obtenerTrackingDetallado } = require('../controllers/trackingController');

// Rutas de tracking
router.get('/stats', requireAuth, obtenerEstadisticasTracking);
router.get('/tracking/:email_id', requireAuth, obtenerTrackingDetallado);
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
router.post('/send', requireAuth, enviarCorreoPersonalizado);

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
router.post('/enviar-notificacion-compra-admin', enviarCorreoNotificacionCompraAdmin);

/**
 * @route POST /api/email/send-custom-html
 * @desc Envía correo con HTML personalizado (para contenido de IA)
 * @access Private (dashboard)
 */
router.post('/send-custom-html', requireAuth, enviarCorreoHTMLPersonalizado); // ← Añade esta nueva ruta

router.get('/track/:email_id/pixel.gif', trackEmailApertura);

router.get('/stats', requireAuth, obtenerEstadisticasTracking);
router.get('/tracking/:email_id', requireAuth, obtenerTrackingDetallado);

module.exports = router;