const express = require("express");
const router = express.Router();
const likeController = require("../controllers/likeController");

router.post("/", likeController.toggleLike);
router.get("/:videoId", likeController.getLikesForVideo);

module.exports = router;
