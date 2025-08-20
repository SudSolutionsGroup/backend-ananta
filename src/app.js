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

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
// Configuración básica de CORS
// Middleware para excluir OPTIONS de la autenticación
app.use((req, res, next) => {
  if (req.method === 'OPTIONS') {
    return next(); // Saltar autenticación para preflight
  }
  // Tu lógica de autenticación normal aquí
  authenticateToken(req, res, next);
});

// Luego configura CORS
app.use(cors({
  origin: ['http://localhost:5173', 'https://tu-frontend.vercel.app'],
  credentials: true
}));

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