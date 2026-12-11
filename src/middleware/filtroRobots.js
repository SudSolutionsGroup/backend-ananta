/**
 * Filtro contra robots para POST /api/clientes (formularios de la página).
 *
 * La página manda dos datos extra (src/utils/antiRobots.jsx en landing-ananta):
 *  - confirmacion_hp: campo oculto que una persona nunca llena.
 *  - t_form: milisegundos desde que se mostró el formulario.
 *
 * Se rechaza (400) si el campo trampa trae algo, o si t_form falta o es menor al mínimo.
 * Las compras con PayPal (traen paypal_id) no pasan por el filtro: el pago ya ocurrió
 * y no se debe perder el registro del cliente.
 * Cada rechazo queda en el log para poder revisar si alguien legítimo fue bloqueado.
 */
const TIEMPO_MINIMO_MS = 2500;

function filtroRobots(req, res, next) {
  const body = req.body || {};
  if (body.paypal_id) return next();

  const trampa = typeof body.confirmacion_hp === 'string' ? body.confirmacion_hp.trim() : '';
  const tiempo = Number(body.t_form);

  let motivo = null;
  if (trampa) motivo = 'campo trampa lleno';
  else if (!Number.isFinite(tiempo)) motivo = 'sin t_form';
  else if (tiempo < TIEMPO_MINIMO_MS) motivo = `envío en ${tiempo} ms`;

  if (motivo) {
    console.warn(`filtroRobots: contacto rechazado (${motivo}) correo=${body.correo || '-'} ip=${req.headers['x-forwarded-for'] || req.ip}`);
    return res.status(400).json({ error: 'No se pudo enviar el formulario. Inténtalo de nuevo.' });
  }
  return next();
}

module.exports = filtroRobots;
