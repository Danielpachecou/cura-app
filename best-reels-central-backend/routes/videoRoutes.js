const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');

// Obtener todos los videos
router.get('/', videoController.getAll);

// Crear un nuevo video
router.post('/', videoController.create);

module.exports = router;

