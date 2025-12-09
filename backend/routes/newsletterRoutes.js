const express = require('express');
const router = express.Router();
const Newsletter = require('../models/Newsletter');

// Get all newsletter subscriptions
router.get('/', async (req, res) => {
  try {
    const newsletters = await Newsletter.find().sort({ createdAt: -1 });
    res.json(newsletters);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add new newsletter subscription
router.post('/', async (req, res) => {
  try {
    const newsletter = new Newsletter({ email: req.body.email });
    const newNewsletter = await newsletter.save();
    res.status(201).json(newNewsletter);
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Email already subscribed' });
    } else {
      res.status(400).json({ message: error.message });
    }
  }
});

// Delete newsletter subscription
router.delete('/:id', async (req, res) => {
  try {
    await Newsletter.findByIdAndDelete(req.params.id);
    res.json({ message: 'Newsletter subscription deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;