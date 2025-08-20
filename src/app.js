const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Configuración AGRESIVA de CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  
  // Manejar preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  next();
});

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Ruta básica de prueba
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Backend funcionando en Vercel!',
    status: 'active',
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use('/api/clientes', require('./routes/clientesRoutes'));
app.use('/api/contacto', require('./routes/emailServiceRoutes'));
app.use('/api/metrics', require('./routes/metricsRoutes'));
app.use('/api/transacciones', require('./routes/transaccionesRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

module.exports = app;