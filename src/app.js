const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

// Import routes
const clientesRoutes = require('./routes/clientesRoutes');
const emailRoutes = require('./routes/emailServiceRoutes');
const metricsRoutes = require('./routes/metricsRoutes');
const transaccionesRoutes = require('./routes/transaccionesRoutes');
const authRoutes = require('./routes/authRoutes'); // Nueva importación

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
// Agrega este middleware antes de tus rutas
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'https://www.sudsolutions.mx');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  next();
});
// Ruta básica de prueba
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Backend funcionando en Vercel!',
    status: 'active',
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use('/api/clientes', clientesRoutes);
app.use('/api/contacto', emailRoutes);
app.use('/api/metrics', metricsRoutes);
app.use('/api/transacciones', transaccionesRoutes); // Nueva ruta para transacciones
app.use('/api/auth', authRoutes); // Nueva ruta para autenticación


// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});


module.exports = app;