const { obtenerEstadisticasEmail, obtenerTrackingPorEmail } = require('../models/EmailTracking');

/**
 * @desc Obtener estadísticas de tracking de emails
 * @route GET /api/email/stats
 * @access Private
 */
exports.obtenerEstadisticasTracking = async (req, res) => {
  try {
    const { email_id } = req.query;
    
    const estadisticas = await obtenerEstadisticasEmail(email_id);
    
    res.status(200).json({
      success: true,
      data: estadisticas
    });
  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Error obteniendo estadísticas de tracking',
      error: error.message
    });
  }
};

/**
 * @desc Obtener tracking detallado por email
 * @route GET /api/email/tracking/:email_id
 * @access Private
 */
exports.obtenerTrackingDetallado = async (req, res) => {
  try {
    const { email_id } = req.params;
    
    const tracking = await obtenerTrackingPorEmail(email_id);
    
    res.status(200).json({
      success: true,
      data: tracking
    });
  } catch (error) {
    console.error('Error obteniendo tracking:', error);
    res.status(500).json({
      success: false,
      message: 'Error obteniendo tracking detallado',
      error: error.message
    });
  }
};