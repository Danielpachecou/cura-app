const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const apiKey = process.env.YOUTUBE_API_KEY;
    const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=10&q=shorts&key=${apiKey}`;

    const response = await axios.get(searchUrl);

    const videos = response.data.items.map(item => ({
      id: item.id.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.high.url,
      url: `https://www.youtube.com/embed/${item.id.videoId}`
    }));

    res.json(videos);
  } catch (error) {
    console.error('Error fetching YouTube videos:', error.response?.data || error);
    res.status(500).json({ error: 'Failed to fetch YouTube videos' });
  }
});

module.exports = router;
