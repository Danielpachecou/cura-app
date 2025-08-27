const { Comment } = require('../models');

exports.getCommentsByVideo = async (req, res) => {
  try {
    const videoId = req.params.videoId;
    const comments = await Comment.findAll({ where: { videoId } });
    res.json(comments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los comentarios.' });
  }
};

exports.createComment = async (req, res) => {
  try {
    const videoId = req.params.videoId;
    const { content, username } = req.body;

    const newComment = await Comment.create({
      videoId,
      content,
      username,
    });

    res.status(201).json(newComment);
  } catch (error) {
    console.error('Error al crear el comentario:', error);
    res.status(500).json({ error: 'Error al crear el comentario.' });
  }
};


