const express = require('express');
const router = express.Router();
const Client = require('../models/Client');
const processAndUpload = require('../middleware/upload');

// Get all clients
router.get('/', async (req, res) => {
  try {
    const clients = await Client.find().sort({ createdAt: -1 });
    res.json(clients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add new client
router.post('/', processAndUpload, async (req, res) => {
  try {
    const { name, designation, description } = req.body;
    const image = req.file ? req.file.path : '';

    const client = new Client({
      name,
      designation,
      description,
      image
    });

    const newClient = await client.save();
    res.status(201).json(newClient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete client
router.delete('/:id', async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }

    // Delete image from Cloudinary if it exists
    if (client.image) {
      const urlParts = client.image.split('/');
      const filename = urlParts[urlParts.length - 1];
      const publicId = `portfolio/${filename.split('.')[0]}`;
      
      try {
        await require('cloudinary').v2.uploader.destroy(publicId);
      } catch (cloudinaryError) {
        console.error('Error deleting from Cloudinary:', cloudinaryError);
        // Continue with database deletion even if Cloudinary deletion fails
      }
    }

    await Client.findByIdAndDelete(req.params.id);
    res.json({ message: 'Client deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;