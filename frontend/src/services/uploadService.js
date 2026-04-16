// Image upload service
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const uploadImage = async (file, title, description, category) => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('title', title)
  formData.append('description', description)
  formData.append('category', category)

  try {
    const response = await axios.post(`${API_URL}/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  } catch (error) {
    console.error('Upload error:', error)
    throw error
  }
}

export const getGalleryPhotos = async () => {
  try {
    const response = await axios.get(`${API_URL}/photos`)
    return response.data
  } catch (error) {
    console.error('Error fetching photos:', error)
    throw error
  }
}

export const deletePhoto = async (photoId) => {
  try {
    const response = await axios.delete(`${API_URL}/photos/${photoId}`)
    return response.data
  } catch (error) {
    console.error('Delete error:', error)
    throw error
  }
}

export const updatePhotoCaption = async (photoId, title, description) => {
  try {
    const response = await axios.patch(`${API_URL}/photos/${photoId}`, {
      title,
      description
    })
    return response.data
  } catch (error) {
    console.error('Update error:', error)
    throw error
  }
}
