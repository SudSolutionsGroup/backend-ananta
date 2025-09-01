const pool = require('../config/db');

class VideoModel {
    static async getAllVideos() {
        const query = `
            SELECT v.*, c.nombre_categoria_video 
            FROM videos v 
            INNER JOIN categorias_videos c ON v.id_categoria_video = c.id_categoria_video
            ORDER BY v.id_video DESC
        `;
        const result = await pool.query(query);
        return result.rows;
    }

    static async getVideoById(id) {
        const query = `
            SELECT v.*, c.nombre_categoria_video 
            FROM videos v 
            INNER JOIN categorias_videos c ON v.id_categoria_video = c.id_categoria_video
            WHERE v.id_video = $1
        `;
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    static async createVideo(titulo, url, id_categoria_video) {
        const query = `
            INSERT INTO videos (titulo, url, id_categoria_video) 
            VALUES ($1, $2, $3) 
            RETURNING *
        `;
        const result = await pool.query(query, [titulo, url, id_categoria_video]);
        return result.rows[0];
    }

    static async updateVideo(id, titulo, url, id_categoria_video) {
        const query = `
            UPDATE videos 
            SET titulo = $1, url = $2, id_categoria_video = $3 
            WHERE id_video = $4 
            RETURNING *
        `;
        const result = await pool.query(query, [titulo, url, id_categoria_video, id]);
        return result.rows[0];
    }

    static async deleteVideo(id) {
        const query = 'DELETE FROM videos WHERE id_video = $1 RETURNING *';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    static async getVideosByCategory(id_categoria_video) {
        const query = `
            SELECT v.*, c.nombre_categoria_video 
            FROM videos v 
            INNER JOIN categorias_videos c ON v.id_categoria_video = c.id_categoria_video
            WHERE v.id_categoria_video = $1
            ORDER BY v.id_video DESC
        `;
        const result = await pool.query(query, [id_categoria_video]);
        return result.rows;
    }

    static async getAllCategories() {
        const query = 'SELECT * FROM categorias_videos ORDER BY nombre_categoria_video';
        const result = await pool.query(query);
        return result.rows;
    }
}

module.exports = VideoModel;