const express = require('express');
const User = require('../models/User');
const Video = require('../models/Video');
const Notification = require('../models/Notification');
const { auth } = require('../middleware/auth.middleware');
const { adminOnly } = require('../middleware/role.middleware');
const catchAsync = require('../utils/catchAsync');

const router = express.Router();

// @route   GET /api/admin/pending-instructors
// @desc    Get pending instructor approvals
// @access  Admin only
router.get('/pending-instructors', auth, adminOnly, catchAsync(async (req, res) => {
  const instructors = await User.find({
    role: "instructor",
    "instructorProfile.isApproved": false
  }).select("-password");

  res.json({
    success: true,
    instructors
  });
}));

// @route   PATCH /api/admin/approve-instructor/:id
// @desc    Approve instructor
// @access  Admin only
router.patch('/approve-instructor/:id', auth, adminOnly, catchAsync(async (req, res) => {
  const instructor = await User.findById(req.params.id);
  
  if (!instructor || instructor.role !== 'instructor') {
    return res.status(404).json({ message: 'Instructor not found' });
  }

  instructor.instructorProfile.isApproved = true;
  instructor.instructorProfile.approvedAt = new Date();

  await instructor.save();

  res.json({
    success: true,
    message: "Instructor approved successfully"
  });
}));

// @route   GET /api/admin/all-instructors
// @desc    Get all instructors (approved and pending)
// @access  Admin only
router.get('/all-instructors', auth, adminOnly, catchAsync(async (req, res) => {
  const instructors = await User.find({
    role: "instructor"
  }).select("-password").sort({ createdAt: -1 });

  res.json({
    success: true,
    instructors
  });
}));

// @route   GET /api/admin/students/:id
// @desc    Get individual student details
// @access  Admin and Instructor
router.get('/students/:id', auth, catchAsync(async (req, res) => {
  // Allow both admin and instructor access
  if (req.user.role !== 'admin' && req.user.role !== 'instructor') {
    return res.status(403).json({ message: 'Admin or Instructor access required' });
  }
  
  const student = await User.findById(req.params.id).select('-password');
  
  if (!student || (student.role !== 'student' && student.role !== 'user')) {
    return res.status(404).json({ message: 'Student not found' });
  }
  
  res.json({
    success: true,
    student
  });
}));

// @route   GET /api/admin/students
// @desc    Get all students
// @access  Admin and Instructor
router.get('/students', auth, catchAsync(async (req, res) => {
  // Allow both admin and instructor access
  if (req.user.role !== 'admin' && req.user.role !== 'instructor') {
    return res.status(403).json({ message: 'Admin or Instructor access required' });
  }
  const students = await User.find({
    $or: [{ role: "student" }, { role: "user" }]
  }).select("-password").sort({ createdAt: -1 });

  res.json({
    success: true,
    students
  });
}));

// @route   GET /api/admin/analytics
// @desc    Get analytics data
// @access  Admin only
router.get('/analytics', auth, adminOnly, catchAsync(async (req, res) => {
  // Get counts
  const totalStudents = await User.countDocuments({ $or: [{ role: "student" }, { role: "user" }] });
  const totalInstructors = await User.countDocuments({ role: "instructor" });
  const totalVideos = await Video.countDocuments();
  const activeSubscriptions = await User.countDocuments({ 
    $or: [{ role: "student" }, { role: "user" }],
    "subscription.isActive": true 
  });

  // Get recent users
  const recentUsers = await User.find({
    $or: [{ role: "student" }, { role: "user" }]
  }).select("name email createdAt").sort({ createdAt: -1 }).limit(5);

  // Get popular videos
  const popularVideos = await Video.find()
    .select("title views rating")
    .sort({ views: -1 })
    .limit(5);

  // Calculate revenue (basic calculation)
  const monthlyRevenue = activeSubscriptions * 19.99; // Assuming $19.99 average

  res.json({
    success: true,
    analytics: {
      totalStudents,
      totalInstructors,
      totalVideos,
      activeSubscriptions,
      monthlyRevenue: monthlyRevenue.toFixed(2),
      totalViews: popularVideos.reduce((sum, video) => sum + (video.views || 0), 0),
      recentUsers,
      popularVideos
    }
  });
}));

// @route   POST /api/admin/notifications
// @desc    Send notification
// @access  Admin and Instructor
router.post('/notifications', auth, catchAsync(async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'instructor') {
    return res.status(403).json({
      success: false,
      message: 'Only admins and instructors can send notifications'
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

// @route   GET /api/admin/notifications
// @desc    Get notifications
// @access  All authenticated users
router.get('/notifications', auth, catchAsync(async (req, res) => {
  let notifications;

  if (req.user.role === 'instructor' || req.user.role === 'admin') {
    // Instructors see all notifications (sent by them and others)
    notifications = await Notification.find({})
      .populate('sender', 'name')
      .sort({ createdAt: -1 });
  } else {
    // Students see notifications targeted to them
    const targetFilters = ['all'];
    
    if (req.user.subscription && req.user.subscription.status === 'active') {
      targetFilters.push('active');
    }
    
    targetFilters.push('beginners', 'intermediate', 'advanced');
    
    notifications = await Notification.find({
      target: { $in: targetFilters }
    }).populate('sender', 'name').sort({ createdAt: -1 });
  }

  res.json({
    success: true,
    notifications
  });
}));

module.exports = router;