const { Video } = require('../models');

module.exports = {
  async getAll(req, res) {
    try {
      const videos = await Video.findAll();
      res.json(videos);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener los videos.' });
    }
  },

  async create(req, res) {
    try {
      const { title, url, thumbnail, description } = req.body;
      const video = await Video.create({ title, url, thumbnail, description });
      res.status(201).json(video);
    } catch (error) {
      res.status(500).json({ error: 'Error al crear el video.' });
    }
  }
};
