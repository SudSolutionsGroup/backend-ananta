const jwt = require('jsonwebtoken');

/**
 * Exige la sesión del dashboard: el token que entrega POST /api/auth/login,
 * enviado como "Authorization: Bearer <token>".
 *
 * Sin token o con token inválido/vencido responde 401. Si falta la llave en
 * el servidor, responde 500 y lo registra: nunca deja pasar sin revisar.
 */
function requireAuth(req, res, next) {
  const secreto = process.env.SUPABASE_JWT_SECRET;
  if (!secreto) {
    console.error('requireAuth: falta SUPABASE_JWT_SECRET; se rechaza la petición.');
    return res.status(500).json({ error: 'Configuración del servidor incompleta' });
  }

  const encabezado = req.headers.authorization || '';
  const [tipo, token] = encabezado.split(' ');
  if (tipo !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Sesión requerida' });
  }

  try {
    req.usuario = jwt.verify(token, secreto);
    return next();
  } catch (error) {
    return res.status(401).json({ error: 'Sesión inválida o vencida' });
  }
}

module.exports = requireAuth;
