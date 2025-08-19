const app = require('./src/app');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

// Exporta la app para Vercel
module.exports = app;

// Solo inicia el servidor localmente (para desarrollo)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}