const express = require('express');
const Notification = require('../models/Notification');
const auth = require('../middleware/auth.middleware');
const catchAsync = require('../utils/catchAsync');

const router = express.Router();

// Create notification (instructors only)
router.post('/', auth, catchAsync(async (req, res) => {
    if (req.user.role !== 'instructor' && req.user.role !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Only instructors can send notifications'
        });
    }

    const { type, subject, message, target } = req.body;

    const notification = await Notification.create({
        type,
        subject,
        message,
        target,
        sender: req.user._id
    });

    res.status(201).json({
        success: true,
        message: 'Notification sent successfully',
        notification
    });
}));

// Get notifications for current user
router.get('/', auth, catchAsync(async (req, res) => {
    let notifications;

    if (req.user.role === 'instructor' || req.user.role === 'admin') {
        // Instructors see all notifications they sent
        notifications = await Notification.find({ sender: req.user._id })
            .sort({ createdAt: -1 });
    } else {
        // Students see notifications targeted to them
        const targetFilters = ['all'];
        
        // Add subscription-based targeting
        if (req.user.subscription && req.user.subscription.status === 'active') {
            targetFilters.push('active');
        }
        
        // Add level-based targeting
        targetFilters.push('beginners', 'intermediate', 'advanced');
        
        notifications = await Notification.find({
            target: { $in: targetFilters }
        })
        .sort({ createdAt: -1 });
    }

    res.json({
        success: true,
        notifications
    });
}));

module.exports = router;