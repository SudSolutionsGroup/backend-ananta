const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Configuración específica de CORS
const corsOptions = {
  origin: [
    'https://www.sudsolutions.mx',
    'https://sudsolutions.mx',
    'http://localhost:3000', // Para desarrollo local
    'http://localhost:5173'  // Si usas Vite
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
};

// Middleware
app.use(cors(corsOptions));
app.options('*', cors(corsOptions)); // Para manejar preflight requests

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