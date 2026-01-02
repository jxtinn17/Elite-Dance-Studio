const express = require('express');
const router = express.Router();
const Class = require('../models/Class');
const { auth } = require('../middleware/auth.middleware');

// Get all classes
router.get('/', auth, async (req, res) => {
    try {
        let classes;
        if (req.user.role === 'instructor' || req.user.role === 'admin') {
            // Instructors see only their classes
            classes = await Class.find({ instructor: req.user.id }).sort({ createdAt: -1 });
        } else {
            // Students see all classes
            classes = await Class.find().populate('instructor', 'name').sort({ createdAt: -1 });
        }
        res.json({ success: true, classes });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get single class
router.get('/:id', auth, async (req, res) => {
    try {
        const classItem = await Class.findOne({ _id: req.params.id, instructor: req.user.id });
        if (!classItem) {
            return res.status(404).json({ success: false, message: 'Class not found' });
        }
        res.json({ success: true, class: classItem });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Create new class
router.post('/', auth, async (req, res) => {
    try {
        const { name, description, level, duration } = req.body;
        
        const newClass = new Class({
            name,
            description,
            level,
            duration,
            instructor: req.user.id
        });
        
        await newClass.save();
        res.status(201).json({ success: true, class: newClass });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Update class
router.put('/:id', auth, async (req, res) => {
    try {
        const { name, description, level, duration } = req.body;
        
        const classItem = await Class.findOneAndUpdate(
            { _id: req.params.id, instructor: req.user.id },
            { name, description, level, duration },
            { new: true }
        );
        
        if (!classItem) {
            return res.status(404).json({ success: false, message: 'Class not found' });
        }
        
        res.json({ success: true, class: classItem });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Delete class
router.delete('/:id', auth, async (req, res) => {
    try {
        const classItem = await Class.findOneAndDelete({ _id: req.params.id, instructor: req.user.id });
        
        if (!classItem) {
            return res.status(404).json({ success: false, message: 'Class not found' });
        }
        
        res.json({ success: true, message: 'Class deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Add videos to class
router.post('/:id/videos', auth, async (req, res) => {
    try {
        const { videos } = req.body;
        
        const classItem = await Class.findOneAndUpdate(
            { _id: req.params.id, instructor: req.user.id },
            { $addToSet: { videos: { $each: videos } } },
            { new: true }
        );
        
        if (!classItem) {
            return res.status(404).json({ success: false, message: 'Class not found' });
        }
        
        res.json({ success: true, class: classItem });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;