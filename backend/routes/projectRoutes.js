const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const processAndUpload = require('../middleware/upload');

// Get all projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add new project
router.post('/', processAndUpload, async (req, res) => {
  try {
    const { name, description } = req.body;
    const image = req.file ? req.file.path : '';

    const project = new Project({
      name,
      description,
      image
    });

    const newProject = await project.save();
    res.status(201).json(newProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete project
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Delete image from Cloudinary if it exists
    if (project.image) {
      // Extract public_id from Cloudinary URL
      const urlParts = project.image.split('/');
      const filename = urlParts[urlParts.length - 1];
      const publicId = `portfolio/${filename.split('.')[0]}`;
      
      try {
        await require('cloudinary').v2.uploader.destroy(publicId);
      } catch (cloudinaryError) {
        console.error('Error deleting from Cloudinary:', cloudinaryError);
        // Continue with database deletion even if Cloudinary deletion fails
      }
    }

    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;