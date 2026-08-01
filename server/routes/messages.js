const express = require('express');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.get('/', protect, async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user._id,
    })
      .populate('participants', 'name avatar')
      .populate({
        path: 'lastMessage',
        select: 'text createdAt',
      })
      .sort({ updatedAt: -1 });

    res.json({ conversations });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const conversation = await Conversation.findById(req.params.id)
      .populate('participants', 'name avatar');

    if (!conversation) return res.status(404).json({ message: 'Conversation not found' });
    if (!conversation.participants.some(p => p._id.toString() === req.user._id.toString())) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const messages = await Message.find({ conversation: req.params.id })
      .populate('sender', 'name avatar')
      .sort({ createdAt: 1 });

    res.json({ conversation, messages });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const { participantId } = req.body;

    if (participantId === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot message yourself' });
    }

    let conversation = await Conversation.findOne({
      participants: { $all: [req.user._id, participantId] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user._id, participantId],
      });
    }

    const populated = await Conversation.findById(conversation._id)
      .populate('participants', 'name avatar');

    res.status(201).json({ conversation: populated });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/:id/messages', protect, upload.single('file'), async (req, res) => {
  try {
    const conversation = await Conversation.findById(req.params.id);
    if (!conversation) return res.status(404).json({ message: 'Conversation not found' });
    if (!conversation.participants.some(p => p.toString() === req.user._id.toString())) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const message = await Message.create({
      conversation: req.params.id,
      sender: req.user._id,
      text: req.body.text || '',
      file: req.file ? {
        url: `/uploads/${req.file.filename}`,
        name: req.file.originalname,
        type: req.file.mimetype,
      } : undefined,
    });

    conversation.lastMessage = message._id;
    await conversation.save();

    const populated = await Message.findById(message._id)
      .populate('sender', 'name avatar');

    res.status(201).json({ message: populated });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
