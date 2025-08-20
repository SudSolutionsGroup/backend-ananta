// app.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

// Define los orígenes permitidos
const allowedOrigins = [
  'https://www.sudsolutions.mx',
  'http://localhost:5173'
];

// Define las opciones de CORS
const corsOptions = {
  origin: function (origin, callback) {
    // Permite solicitudes sin origen (como las de un cliente REST)
    // o si el origen está en la lista de permitidos
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

// Import routes
const clientesRoutes = require('./routes/clientesRoutes');
const emailRoutes = require('./routes/emailServiceRoutes');
const metricsRoutes = require('./routes/metricsRoutes');
const transaccionesRoutes = require('./routes/transaccionesRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware
app.use(cors(corsOptions)); // Aplica las opciones de CORS aquí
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