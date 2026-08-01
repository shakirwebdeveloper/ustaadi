const express = require('express');
const SiteReview = require('../models/SiteReview');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const reviews = await SiteReview.find()
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
    const avgRating = reviews.length > 0 ? (totalRating / reviews.length).toFixed(1) : 0;

    res.json({ reviews, stats: { total: reviews.length, avgRating: Number(avgRating) } });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const { text, rating } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Review text is required' });
    }

    const review = await SiteReview.create({
      user: req.user._id,
      text: text.trim(),
      rating: rating || 5,
    });

    const populated = await SiteReview.findById(review._id)
      .populate('user', 'name avatar');

    res.status(201).json({ review: populated });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const review = await SiteReview.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this review' });
    }

    await SiteReview.findByIdAndDelete(req.params.id);
    res.json({ message: 'Review removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
