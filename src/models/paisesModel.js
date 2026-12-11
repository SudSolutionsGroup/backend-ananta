const pool = require('../config/db');

/**
 * Nombre del país según la tabla `paises` de la base de datos.
 * La tabla es la única fuente: la página, el panel y los correos usan los mismos ids.
 * Si el id no existe (o falla la consulta) lo registra y regresa un texto visible,
 * para que el correo se mande igual y quede claro que el país no se reconoció.
 */
async function nombrePais(idPais) {
  const id = parseInt(idPais, 10);
  if (!Number.isInteger(id)) return 'No especificado';
  try {
    const { rows } = await pool.query('SELECT nombre_pais FROM paises WHERE id_pais = $1', [id]);
    if (rows[0]) return rows[0].nombre_pais;
    console.error(`nombrePais: no existe el país con id ${id}`);
    return `País sin registrar (id ${id})`;
  } catch (error) {
    console.error('nombrePais: falló la consulta', error);
    return `País no disponible (id ${id})`;
  }
}

module.exports = { nombrePais };
