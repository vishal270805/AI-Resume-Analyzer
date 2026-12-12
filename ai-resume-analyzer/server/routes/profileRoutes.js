const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Resume = require('../models/Resume');
const { protect } = require('../middleware/auth');

// @desc    Get user profile statistics
// @route   GET /api/profile/stats
// @access  Private
router.get('/stats', protect, async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id });
    
    const totalAnalyses = resumes.length;
    const averageScore = totalAnalyses > 0 
      ? Math.round(resumes.reduce((acc, curr) => acc + curr.score, 0) / totalAnalyses) 
      : 0;

    res.json({
      success: true,
      stats: {
        name: req.user.name,
        email: req.user.email,
        createdAt: req.user.createdAt,
        totalAnalyses,
        averageScore
      }
    });
  } catch (error) {
    console.error('Fetch profile stats error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @desc    Update user profile (Name and Email)
// @route   PUT /api/profile/update
// @access  Private
router.put('/update', protect, async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Check if new email is already taken by another user
    if (email && email.toLowerCase() !== user.email.toLowerCase()) {
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({ success: false, message: 'Email already in use' });
      }
      user.email = email;
    }

    if (name) {
      user.name = name;
    }

    const updatedUser = await user.save();

    res.json({
      success: true,
      user: {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        createdAt: updatedUser.createdAt
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
