const Media = require("../models/Media");
const fs = require("fs");
const path = require("path");

exports.uploadMedia = async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ message: "No file uploaded" });

    const newMedia = new Media({
      filename: file.filename,
      originalName: file.originalname,
      fileType: file.mimetype,
      filePath: file.path
    });

    await newMedia.save();
    res.status(201).json({ message: "File uploaded successfully", data: newMedia });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMedia = async (req, res) => {
  try {
    const media = await Media.find().sort({ uploadDate: -1 });
    res.json(media);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;

    const media = await Media.findById(id);
    if (!media) {
      return res.status(404).json({ message: "Media not found" });
    }

    // Delete file from uploads folder
    const filePath = path.join(__dirname, "..", media.filePath);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Delete from DB
    await Media.findByIdAndDelete(id);

    res.json({ message: "Media deleted successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};