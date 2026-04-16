import { useState } from 'react'
import { uploadImage } from '../services/uploadService'

export default function PhotoUploadForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [error, setError] = useState(null)
  const [preview, setPreview] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Architecture'
  })

  const categories = ['Architecture', 'Interior', 'Rituals', 'Events', 'Community', 'Deity']

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const file = e.target.file.files[0]
      if (!file) {
        setError('Please select a file')
        setIsLoading(false)
        return
      }

      await uploadImage(
        file,
        formData.title,
        formData.description,
        formData.category
      )

      setUploadSuccess(true)
      setFormData({ title: '', description: '', category: 'Architecture' })
      setPreview(null)
      e.target.reset()

      setTimeout(() => setUploadSuccess(false), 3000)
    } catch (err) {
      setError(err.message || 'Upload failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-temple-dark mb-6">Upload Photo to Gallery</h2>

      {uploadSuccess && (
        <div className="mb-4 p-4 bg-green-100 border-l-4 border-green-500 text-green-700 rounded">
          ✓ Photo uploaded successfully!
        </div>
      )}

      {error && (
        <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded">
          ✕ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* File Upload */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            📸 Select Image
          </label>
          <div className="border-2 border-dashed border-temple-gold rounded-lg p-8 text-center cursor-pointer hover:bg-gray-50 transition">
            <input
              type="file"
              name="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="file-input"
              required
            />
            <label htmlFor="file-input" className="cursor-pointer">
              {preview ? (
                <div className="space-y-2">
                  <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
                  <p className="text-sm text-gray-600">Click to change</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="text-5xl">📷</div>
                  <p className="text-gray-600">Click to select image or drag and drop</p>
                  <p className="text-xs text-gray-500">Max file size: 10MB</p>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Photo Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="e.g., Temple Entrance"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Describe the photo..."
            rows="4"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
          ></textarea>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-temple-gold text-temple-dark py-3 rounded-lg font-bold text-lg hover:bg-temple-saffron transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? '⏳ Uploading...' : '📤 Upload Photo'}
        </button>
      </form>

      <p className="text-xs text-gray-500 mt-4 text-center">
        Images will be hosted on Cloudinary and appear in the gallery
      </p>
    </div>
  )
}
