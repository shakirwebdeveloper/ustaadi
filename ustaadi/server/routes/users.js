const express = require('express');
const User = require('../models/User');
const Course = require('../models/Course');
const Progress = require('../models/Progress');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || !q.trim()) return res.json({ users: [] });

    const users = await User.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
      ],
    }).select('name email avatar bio followers roleType educationLevel institution');

    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password -resetPasswordToken -resetPasswordExpire');
    if (!user) return res.status(404).json({ message: 'User not found' });

    const courses = await Course.find({ instructor: user._id })
      .populate('instructor', 'name avatar')
      .sort({ createdAt: -1 });

    res.json({ user, courses });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/profile', protect, upload.single('avatar'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const { name, bio, educationLevel, institution } = req.body;

    if (name) user.name = name;
    if (bio !== undefined) user.bio = bio;
    if (educationLevel !== undefined) user.educationLevel = educationLevel;
    if (institution !== undefined) user.institution = institution;
    if (req.file) user.avatar = `/uploads/${req.file.filename}`;

    await user.save();
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/follow/:id', protect, async (req, res) => {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot follow yourself' });
    }

    const targetUser = await User.findById(req.params.id);
    if (!targetUser) return res.status(404).json({ message: 'User not found' });

    const currentUser = await User.findById(req.user._id);
    const isFollowing = currentUser.following.includes(req.params.id);

    if (isFollowing) {
      currentUser.following.pull(req.params.id);
      targetUser.followers.pull(req.user._id);
    } else {
      currentUser.following.push(req.params.id);
      targetUser.followers.push(req.user._id);
    }

    await currentUser.save();
    await targetUser.save();

    res.json({ following: !isFollowing });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id/progress', protect, async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.params.id })
      .populate('course', 'title thumbnail lessons');
    res.json({ progress });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/progress/:courseId', protect, async (req, res) => {
  try {
    const { lessonId } = req.body;
    let progress = await Progress.findOne({
      user: req.user._id,
      course: req.params.courseId,
    });

    if (!progress) {
      progress = await Progress.create({
        user: req.user._id,
        course: req.params.courseId,
        completedLessons: [],
      });
    }

    const idx = progress.completedLessons.indexOf(lessonId);
    if (idx === -1) {
      progress.completedLessons.push(lessonId);
    } else {
      progress.completedLessons.splice(idx, 1);
    }
    progress.lastAccessed = Date.now();
    await progress.save();

    res.json({ progress });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
