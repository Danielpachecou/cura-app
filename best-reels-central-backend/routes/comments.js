const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');

// Listar comentarios de un video
router.get('/:videoId', commentController.getCommentsByVideo);

// Crear comentario nuevo
router.post('/:videoId', commentController.createComment);

module.exports = router;

