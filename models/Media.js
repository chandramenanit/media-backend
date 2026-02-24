const mongoose = require("mongoose");

const mediaSchema = new mongoose.Schema({
  filename: String,
  originalName: String,
  fileType: String,
  filePath: String,
  uploadDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Media", mediaSchema);