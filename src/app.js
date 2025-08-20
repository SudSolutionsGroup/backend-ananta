const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
// require('dotenv').config(); // Ya lo haces en server.js, puedes quitarlo aquí

// Import routes
const clientesRoutes = require('./routes/clientesRoutes');
const emailRoutes = require('./routes/emailServiceRoutes');
const metricsRoutes = require('./routes/metricsRoutes');
const transaccionesRoutes = require('./routes/transaccionesRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware - CORS configurado para Vercel
app.use(cors({
  origin: function (origin, callback) {
    // Permitir requests sin origin (como apps móviles, Postman, etc.)
    if (!origin) return callback(null, true);
    
    const allowedOrigins = [
      process.env.FRONTEND_URL,
      'https://tu-frontend.vercel.app', // ← REEMPLAZA ESTO con tu URL real
      'http://localhost:3000',
      'http://localhost:3001',
      'http://localhost:5173' // Para Vite/React
    ].filter(Boolean); // Remover valores falsos

    if (allowedOrigins.includes(origin) || 
        allowedOrigins.some(allowed => origin.includes(allowed)) ||
        origin.includes('vercel.app') || // Permitir cualquier subdominio de vercel
        origin.includes('localhost')) {
      callback(null, true);
    } else {
      console.log('Bloqueado por CORS:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS', 'HEAD'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept']
}));

// Manejar preflight requests
app.options('*', cors());

app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint (importante para Vercel)
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: 'Backend funcionando correctamente',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Routes
app.use('/api/clientes', clientesRoutes);
app.use('/api/contacto', emailRoutes);
app.use('/api/metrics', metricsRoutes);
app.use('/api/transacciones', transaccionesRoutes);
app.use('/api/auth', authRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ 
    message: 'API Backend funcionando',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      clientes: '/api/clientes',
      contacto: '/api/contacto',
      metrics: '/api/metrics',
      transacciones: '/api/transacciones',
      auth: '/api/auth'
    }
  });
});

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Endpoint no encontrado',
    path: req.originalUrl,
    availableEndpoints: [
      '/api/health',
      '/api/clientes',
      '/api/contacto', 
      '/api/metrics',
      '/api/transacciones',
      '/api/auth'
    ]
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  
  // Manejar errores de CORS
  if (err.message === 'Not allowed by CORS') {
    return res.status(403).json({ 
      error: 'Origen no permitido',
      message: 'El dominio del frontend no está autorizado para acceder a este recurso',
      allowedOrigins: [
        process.env.FRONTEND_URL,
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:5173'
      ].filter(Boolean)
    });
  }

  res.status(500).json({ 
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong!',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

module.exports = app;