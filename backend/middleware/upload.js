const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const sharp = require('sharp');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Configure multer with memory storage for image processing
const storage = multer.memoryStorage();

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Not an image! Please upload an image.'), false);
    }
  }
});

// Middleware to crop and upload image to Cloudinary
const processAndUpload = async (req, res, next) => {
  // First, handle the multer upload
  upload.single('image')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }

    // If no file was uploaded, continue
    if (!req.file) {
      return next();
    }

    try {
      // Crop image to 450x350 ratio
      const croppedImageBuffer = await sharp(req.file.buffer)
        .resize(450, 350, {
          fit: 'cover',
          position: 'center'
        })
        .toBuffer();

      // Upload to Cloudinary
      const uploadPromise = new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: 'portfolio',
            resource_type: 'image'
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        uploadStream.end(croppedImageBuffer);
      });

      const result = await uploadPromise;
      
      // Store the Cloudinary URL in req.file.path for access in routes
      req.file.path = result.secure_url;
      req.file.cloudinaryId = result.public_id; // Store public_id for deletion later
      
      next();
    } catch (error) {
      res.status(500).json({ message: 'Error processing image: ' + error.message });
    }
  });
};

module.exports = processAndUpload;