import express from 'express'
import multer from 'multer'
import cloudinary from 'cloudinary'
import Photo from '../models/Photo.js'
import { successResponse, errorResponse } from '../utils/helpers.js'

const router = express.Router()

// Configure cloudinary
cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
})

// Configure multer for file upload
const storage = multer.memoryStorage()
const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true)
    } else {
      cb(new Error('Only image files are allowed'))
    }
  },
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
  }
})

// Upload image to Cloudinary
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file provided'
      })
    }

    const { title, description, category } = req.body

    // Upload to cloudinary
    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.v2.uploader.upload_stream(
        {
          folder: 'dasauti-mandir/gallery',
          resource_type: 'auto'
        },
        (error, result) => {
          if (error) reject(error)
          else resolve(result)
        }
      )
      uploadStream.end(req.file.buffer)
    })

    // Save to database
    const photo = new Photo({
      title,
      description,
      imageUrl: result.secure_url,
      cloudinaryId: result.public_id,
      uploadedBy: req.user?.id || null, // Will implement auth
      tags: category ? [category] : [],
      postedToSocial: {
        instagram: false,
        facebook: false,
        twitter: false
      }
    })

    await photo.save()

    return successResponse(res, 201, photo, 'Image uploaded successfully')
  } catch (error) {
    return errorResponse(res, 500, error)
  }
})

// Get all photos
router.get('/', async (req, res) => {
  try {
    const category = req.query.category
    let query = {}
    
    if (category) {
      query.tags = category
    }

    const photos = await Photo.find(query).sort({ createdAt: -1 })
    return successResponse(res, 200, photos, 'Photos fetched successfully')
  } catch (error) {
    return errorResponse(res, 500, error)
  }
})

// Get photo by ID
router.get('/:id', async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id)
    
    if (!photo) {
      return res.status(404).json({
        success: false,
        error: 'Photo not found'
      })
    }

    return successResponse(res, 200, photo, 'Photo fetched successfully')
  } catch (error) {
    return errorResponse(res, 500, error)
  }
})

// Update photo details
router.patch('/:id', async (req, res) => {
  try {
    const { title, description } = req.body
    
    const photo = await Photo.findByIdAndUpdate(
      req.params.id,
      { title, description, updatedAt: Date.now() },
      { new: true }
    )

    if (!photo) {
      return res.status(404).json({
        success: false,
        error: 'Photo not found'
      })
    }

    return successResponse(res, 200, photo, 'Photo updated successfully')
  } catch (error) {
    return errorResponse(res, 500, error)
  }
})

// Delete photo
router.delete('/:id', async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id)

    if (!photo) {
      return res.status(404).json({
        success: false,
        error: 'Photo not found'
      })
    }

    // Delete from cloudinary
    if (photo.cloudinaryId) {
      await cloudinary.v2.uploader.destroy(photo.cloudinaryId)
    }

    // Delete from database
    await Photo.findByIdAndDelete(req.params.id)

    return successResponse(res, 200, null, 'Photo deleted successfully')
  } catch (error) {
    return errorResponse(res, 500, error)
  }
})

// Get gallery categories
router.get('/stats/categories', async (req, res) => {
  try {
    const categories = await Photo.distinct('tags')
    const stats = {
      totalPhotos: await Photo.countDocuments(),
      categories: categories,
      totalCategories: categories.length
    }
    return successResponse(res, 200, stats, 'Stats fetched successfully')
  } catch (error) {
    return errorResponse(res, 500, error)
  }
})

export default router
