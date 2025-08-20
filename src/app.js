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

// 🔥 SOLUCIÓN: Agrega esto AL PRINCIPIO de tu middleware
// Manejar preflight OPTIONS antes de cualquier middleware de autenticación
app.options('*', (req, res) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  res.header('Access-Control-Allow-Credentials', 'true');
  res.status(200).end();
});

// Configuración de CORS para todas las responses
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.header('Access-Control-Allow-Credentials', 'true');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

// Si usas el paquete cors, configúralo así:
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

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