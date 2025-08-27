const { Like } = require("../models");

exports.toggleLike = async (req, res) => {
  try {
    const { videoId, username } = req.body;

    if (!videoId || !username)
      return res.status(400).json({ error: "videoId y username son requeridos" });

    // Verificamos si ya existe el like
    const existingLike = await Like.findOne({ where: { videoId, username } });

    if (existingLike) {
      // Quitar like
      await existingLike.destroy();
      return res.json({ liked: false });
    } else {
      // Agregar like
      await Like.create({ videoId, username });
      return res.json({ liked: true });
    }
  } catch (error) {
    console.error("Error en toggleLike:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

exports.getLikesForVideo = async (req, res) => {
  try {
    const { videoId } = req.params;
    const likes = await Like.findAll({ where: { videoId } });
    res.json({ totalLikes: likes.length });
  } catch (error) {
    console.error("Error al obtener likes:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};
