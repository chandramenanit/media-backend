const express = require("express");
const multer = require("multer");
const path = require("path");

const {
  uploadMedia,
  getMedia,
  deleteMedia
} = require("../controllers/mediaController");

const router = express.Router();

// Multer storage config
const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Routes
router.post("/upload", upload.single("media"), uploadMedia);
router.get("/media", getMedia);
router.delete("/media/:id", deleteMedia);

module.exports = router;