const VideoModel = require('../models/videosModel');

const videosController = {
    getAllVideos: async (req, res) => {
        try {
            const videos = await VideoModel.getAllVideos();
            res.json({
                success: true,
                data: videos
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error al obtener los videos',
                error: error.message
            });
        }
    },

    getVideoById: async (req, res) => {
        try {
            const { id } = req.params;
            const video = await VideoModel.getVideoById(id);
            
            if (!video) {
                return res.status(404).json({
                    success: false,
                    message: 'Video no encontrado'
                });
            }

            res.json({
                success: true,
                data: video
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error al obtener el video',
                error: error.message
            });
        }
    },

    createVideo: async (req, res) => {
        try {
            const { titulo, url, id_categoria_video } = req.body;

            if (!titulo || !url || !id_categoria_video) {
                return res.status(400).json({
                    success: false,
                    message: 'Todos los campos son obligatorios'
                });
            }

            const newVideo = await VideoModel.createVideo(titulo, url, id_categoria_video);
            
            res.status(201).json({
                success: true,
                message: 'Video creado exitosamente',
                data: newVideo
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error al crear el video',
                error: error.message
            });
        }
    },

    updateVideo: async (req, res) => {
        try {
            const { id } = req.params;
            const { titulo, url, id_categoria_video } = req.body;

            if (!titulo || !url || !id_categoria_video) {
                return res.status(400).json({
                    success: false,
                    message: 'Todos los campos son obligatorios'
                });
            }

            const updatedVideo = await VideoModel.updateVideo(id, titulo, url, id_categoria_video);
            
            if (!updatedVideo) {
                return res.status(404).json({
                    success: false,
                    message: 'Video no encontrado'
                });
            }

            res.json({
                success: true,
                message: 'Video actualizado exitosamente',
                data: updatedVideo
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error al actualizar el video',
                error: error.message
            });
        }
    },

    deleteVideo: async (req, res) => {
        try {
            const { id } = req.params;
            const deletedVideo = await VideoModel.deleteVideo(id);
            
            if (!deletedVideo) {
                return res.status(404).json({
                    success: false,
                    message: 'Video no encontrado'
                });
            }

            res.json({
                success: true,
                message: 'Video eliminado exitosamente',
                data: deletedVideo
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error al eliminar el video',
                error: error.message
            });
        }
    },

    getVideosByCategory: async (req, res) => {
        try {
            const { id_categoria } = req.params;
            const videos = await VideoModel.getVideosByCategory(id_categoria);
            
            res.json({
                success: true,
                data: videos
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error al obtener videos por categoría',
                error: error.message
            });
        }
    },

    getAllCategories: async (req, res) => {
        try {
            const categories = await VideoModel.getAllCategories();
            res.json({
                success: true,
                data: categories
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error al obtener las categorías',
                error: error.message
            });
        }
    }
};

module.exports = videosController;