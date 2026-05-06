const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private (Any logged-in user)
router.get('/profile', protect, (req, res) => {
  res.json({ message: 'Welcome to your profile', user: req.user });
});

// @desc    Get admin dashboard
// @route   GET /api/users/admin-dashboard
// @access  Private/Admin
router.get('/admin-dashboard', protect, authorize('admin'), (req, res) => {
  res.json({ message: 'Welcome to the Admin Dashboard', user: req.user });
});

// @desc    Get moderator dashboard
// @route   GET /api/users/moderator-dashboard
// @access  Private/Admin or Moderator
router.get('/moderator-dashboard', protect, authorize('admin', 'moderator'), (req, res) => {
  res.json({ message: 'Welcome to the Moderator Dashboard', user: req.user });
});

module.exports = router;
