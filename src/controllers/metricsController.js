const { getClientesStats, getSumaTransacciones } = require('../models/metricsModel');

exports.getStats = async (req, res) => {
  try {
    const [stats, transacciones] = await Promise.all([
      getClientesStats(),
      getSumaTransacciones()
    ]);
    
    res.json({
      clientes: {
        total: stats.total_clientes,
        contactados: stats.contactados,
        no_contactados: stats.no_contactados,
        pendientes: stats.pendientes,
        total_transacciones: stats.total_transacciones
      },
      transacciones: {
        total: transacciones.total || 0 // Por si no hay transacciones y devuelve null
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};