const express = require("express");
const router = express.Router();
const externalController = require("../controllers/externalVideosController");

// GET /api/external-videos
router.get("/", externalController.getExternalVideos);

module.exports = router;
