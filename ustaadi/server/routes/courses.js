const express = require('express');
const Course = require('../models/Course');
const Progress = require('../models/Progress');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { search, level, category } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
      ];
    }
    if (level && level !== 'All') query.level = level;
    if (category) query.category = { $regex: category, $options: 'i' };

    const courses = await Course.find(query)
      .populate('instructor', 'name avatar')
      .sort({ createdAt: -1 });

    res.json({ courses });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name avatar bio followers');

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    course.viewCount = (course.viewCount || 0) + 1;
    await course.save();

    res.json({ course });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', protect, upload.single('thumbnail'), async (req, res) => {
  try {
    const { title, description, category, level, lessons, tags } = req.body;

    let parsedLessons = [];
    if (lessons) {
      try {
        parsedLessons = typeof lessons === 'string' ? JSON.parse(lessons) : lessons;
      } catch {
        return res.status(400).json({ message: 'Invalid lessons format' });
      }
    }

    if (!parsedLessons.length) {
      return res.status(400).json({ message: 'At least one lesson is required' });
    }

    const course = await Course.create({
      title,
      description,
      category,
      level: level || 'Beginner',
      instructor: req.user._id,
      thumbnail: req.file ? `/uploads/${req.file.filename}` : '',
      lessons: parsedLessons,
      tags: tags ? (typeof tags === 'string' ? tags.split(',').map(t => t.trim()) : tags) : [],
    });

    const populated = await Course.findById(course._id)
      .populate('instructor', 'name avatar');

    res.status(201).json({ course: populated });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', protect, upload.single('thumbnail'), async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { title, description, category, level, lessons, tags } = req.body;

    if (title) course.title = title;
    if (description) course.description = description;
    if (category) course.category = category;
    if (level) course.level = level;
    if (req.file) course.thumbnail = `/uploads/${req.file.filename}`;
    if (lessons) {
      try {
        course.lessons = typeof lessons === 'string' ? JSON.parse(lessons) : lessons;
      } catch {
        return res.status(400).json({ message: 'Invalid lessons format' });
      }
    }
    if (tags) course.tags = typeof tags === 'string' ? tags.split(',').map(t => t.trim()) : tags;

    await course.save();

    const populated = await Course.findById(course._id)
      .populate('instructor', 'name avatar');

    res.json({ course: populated });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Course.findByIdAndDelete(req.params.id);
    await Progress.deleteMany({ course: req.params.id });

    res.json({ message: 'Course removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id/like', protect, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    const idx = course.likedBy.indexOf(req.user._id);
    if (idx === -1) {
      course.likedBy.push(req.user._id);
      course.likeCount = (course.likeCount || 0) + 1;
    } else {
      course.likedBy.splice(idx, 1);
      course.likeCount = Math.max(0, (course.likeCount || 0) - 1);
    }

    await course.save();
    res.json({ liked: idx === -1, likeCount: course.likeCount });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
