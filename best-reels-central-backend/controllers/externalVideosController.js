const { google } = require("googleapis");

const youtube = google.youtube({
  version: "v3",
  auth: process.env.YOUTUBE_API_KEY, // Usa tu API KEY
});

exports.getExternalVideos = async (req, res) => {
  try {
    // Buscamos videos tipo "shorts"
    const result = await youtube.search.list({
      part: "snippet",
      maxResults: 10,
      q: "shorts", // palabra clave
      type: "video",
    });

    const videos = result.data.items.map((item) => ({
      id: `yt-${item.id.videoId}`,
      title: item.snippet.title,
      url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
      thumbnail: item.snippet.thumbnails.high.url,
      engagement: Math.floor(Math.random() * 100000), // provisional
    }));

    // Ordenamos de mayor a menor engagement
    videos.sort((a, b) => b.engagement - a.engagement);

    res.json(videos);
  } catch (error) {
    console.error("Error fetching YouTube videos:", error);
    res.status(500).json({ error: "Error fetching videos" });
  }
};
