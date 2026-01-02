const mongoose = require('mongoose');

const VideoSchema = new mongoose.Schema({
  title: String,
  description: String,
  filename: String,
  path: String,
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  duration: String,
  thumbnail: String,
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Video', VideoSchema);