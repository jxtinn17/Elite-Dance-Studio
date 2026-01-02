const express = require('express');
const multer = require('multer');
const path = require('path');
const Video = require('../models/Video');
const { auth } = require('../middleware/auth.middleware');
const { instructorOnly } = require('../middleware/role.middleware');
const instructorApproval = require('../middleware/instructor.middleware');

const router = express.Router();

// Configure multer for video uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/videos/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /mp4|avi|mov|wmv/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    if (extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only video files are allowed'));
    }
  }
});

// @route   GET /api/videos/demo
// @desc    Get demo videos
// @access  Public
router.get('/demo', async (req, res) => {
  try {
    const videos = await Video.find().populate('instructor', 'name').limit(3);
    res.json({ success: true, videos });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

// @route   GET /api/videos
// @desc    Get all videos (premium)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const videos = await Video.find().populate('instructor', 'name');
    res.json({ success: true, videos });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

// @route   POST /api/videos/upload
// @desc    Upload video (instructors only)
// @access  Private (Instructor)
router.post('/upload', auth, instructorOnly, upload.single('video'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: 'No video file uploaded' });
    }

    const { title, description } = req.body;

    // Save video metadata to database
    const video = new Video({
      title,
      description,
      filename: req.file.filename,
      path: req.file.path,
      instructor: req.user._id
    });

    await video.save();

    res.json({
      success: true,
      msg: 'Video uploaded successfully',
      video
    });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

// @route   GET /api/videos/:id/stream
// @desc    Stream video file
// @access  Public (for video tag compatibility)
router.get('/:id/stream', async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) {
      return res.status(404).json({ msg: 'Video not found' });
    }

    const videoPath = path.join(__dirname, '..', video.path);
    const fs = require('fs');
    
    if (!fs.existsSync(videoPath)) {
      return res.status(404).json({ msg: 'Video file not found' });
    }

    const stat = fs.statSync(videoPath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunksize = (end - start) + 1;
      const file = fs.createReadStream(videoPath, { start, end });
      const head = {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize,
        'Content-Type': 'video/mp4',
      };
      res.writeHead(206, head);
      file.pipe(res);
    } else {
      const head = {
        'Content-Length': fileSize,
        'Content-Type': 'video/mp4',
      };
      res.writeHead(200, head);
      fs.createReadStream(videoPath).pipe(res);
    }
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

// @route   DELETE /api/videos/:id
// @desc    Delete video
// @access  Private (Instructor)
router.delete('/:id', auth, instructorOnly, async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) {
      return res.status(404).json({ msg: 'Video not found' });
    }

    // Check if user owns the video
    if (video.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ msg: 'Not authorized' });
    }

    // Delete file from filesystem
    const fs = require('fs');
    const videoPath = path.join(__dirname, '..', video.path);
    if (fs.existsSync(videoPath)) {
      fs.unlinkSync(videoPath);
    }

    await Video.findByIdAndDelete(req.params.id);
    res.json({ success: true, msg: 'Video deleted successfully' });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

module.exports = router;