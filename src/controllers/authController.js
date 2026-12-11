const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuarioModel');
const pool = require('../config/db');

const authController = {
    async login(req, res) {
        try {
            const { username, password } = req.body;
            
            // Buscar usuario
            const usuario = await Usuario.findByUsername(username);
            if (!usuario) {
                return res.status(401).json({ error: 'Credenciales inválidas' });
            }
            
            // Verificar contraseña
            const isMatch = await bcrypt.compare(password, usuario.password_hash);
            if (!isMatch) {
                return res.status(401).json({ error: 'Credenciales inválidas' });
            }
            
            // Crear token JWT
            const token = jwt.sign(
                { id: usuario.id, username: usuario.username, rol: usuario.rol },
                process.env.SUPABASE_JWT_SECRET,
                { expiresIn: '8h' } // una jornada de trabajo en el dashboard
            );
            
            res.json({ token, usuario: { id: usuario.id, username: usuario.username, email: usuario.email, rol: usuario.rol } });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error en el servidor' });
        }
    },

    async register(req, res) {
        try {
            const { username, email, password, rol } = req.body;
            
            // Verificar si el usuario ya existe
            const usuarioExistente = await Usuario.findByUsername(username);
            if (usuarioExistente) {
                return res.status(400).json({ error: 'El nombre de usuario ya está en uso' });
            }
            
            // Hash de la contraseña
            const salt = await bcrypt.genSalt(10);
            const password_hash = await bcrypt.hash(password, salt);
            
            // Crear nuevo usuario
            const nuevoUsuario = await Usuario.create({
                username,
                email,
                password_hash,
                salt,
                rol: rol || 'usuario'
            });
            
            res.status(201).json(nuevoUsuario);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error en el servidor' });
        }
    },

    async getUsuarios(req, res) {
    try {
        const query = 'SELECT id, username, email, rol, creado_en FROM usuarios';
        const { rows } = await pool.query(query);
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener usuarios' });
    }
},

async deleteUsuario(req, res) {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM usuarios WHERE id = $1 RETURNING id';
        const { rowCount } = await pool.query(query, [id]);
        
        if (rowCount === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        
        res.json({ message: 'Usuario eliminado correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al eliminar usuario' });
    }
},
// Actualizar usuario
async updateUsuario(req, res) {
    try {
        const { id } = req.params;
        const { username, email, rol } = req.body;
        
        const query = `
            UPDATE usuarios 
            SET username = $1, email = $2, rol = $3 
            WHERE id = $4
            RETURNING id, username, email, rol, creado_en
        `;
        const values = [username, email, rol, id];
        const { rows } = await pool.query(query, values);
        
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al actualizar usuario' });
    }
},

// Cambiar contraseña
async updatePassword(req, res) {
    try {
        const { id } = req.params;
        const { currentPassword, newPassword } = req.body;
        
        // 1. Verificar contraseña actual
        const userQuery = 'SELECT password_hash FROM usuarios WHERE id = $1';
        const userResult = await pool.query(userQuery, [id]);
        
        if (userResult.rows.length === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        
        const user = userResult.rows[0];
        const isMatch = await bcrypt.compare(currentPassword, user.password_hash);
        
        if (!isMatch) {
            return res.status(401).json({ error: 'Contraseña actual incorrecta' });
        }
        
        // 2. Actualizar contraseña
        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(newPassword, salt);
        
        const updateQuery = `
            UPDATE usuarios 
            SET password_hash = $1, salt = $2 
            WHERE id = $3
        `;
        await pool.query(updateQuery, [password_hash, salt, id]);
        
        res.json({ message: 'Contraseña actualizada correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al cambiar contraseña' });
    }
}
};

module.exports = authController;