const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { sequelize } = require('./models');

// Importar rutas
const videoRoutes = require('./routes/videoRoutes');
const likeRoutes = require('./routes/likes');
const commentRoutes = require('./routes/comments');
const externalRoutes = require("./routes/external");
const youtubeRoutes = require("./routes/youtube");



const app = express();
const PORT = process.env.PORT || 5232;

app.use(cors());
app.use(express.json());

// Rutas principales
app.use('/api/videos', videoRoutes);
app.use('/api/likes', likeRoutes);
app.use('/api/comments', commentRoutes);
app.use("/api/external-videos", externalRoutes);
app.use("/api/youtube", youtubeRoutes);

app.get('/', (req, res) => {
  res.send('Best Reels Central Backend is running');
});

app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`);
  try {
    await sequelize.sync();
    console.log('Database connected');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
});


