const pool = require('../config/db');

const Usuario = {
    async findByUsername(username) {
        const query = 'SELECT * FROM usuarios WHERE username = $1';
        const values = [username];
        const { rows } = await pool.query(query, values);
        return rows[0];
    },

    async create(usuarioData) {
        const { username, email, password_hash, salt, rol } = usuarioData;
        const query = `
            INSERT INTO usuarios (username, email, password_hash, salt, rol)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, username, email, rol, creado_en
        `;
        const values = [username, email, password_hash, salt, rol];
        const { rows } = await pool.query(query, values);
        return rows[0];
    }
};

module.exports = Usuario;