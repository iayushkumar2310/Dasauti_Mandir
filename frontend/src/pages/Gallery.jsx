import { useState } from 'react'
import { galleryImages, getCategories, getGalleryByCategory } from '../services/galleryService'

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [filteredImages, setFilteredImages] = useState(galleryImages)

  const categories = ['All', ...getCategories()]

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    if (category === 'All') {
      setFilteredImages(galleryImages)
    } else {
      setFilteredImages(getGalleryByCategory(category))
    }
  }

  const handleImageError = (e) => {
    // Fallback gradient if image doesn't load
    e.target.style.display = 'none'
    e.target.parentElement.classList.add('bg-gradient-to-br', 'from-temple-dark', 'via-temple-saffron', 'to-temple-gold')
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-temple-dark to-temple-saffron text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Temple Gallery</h1>
          <p className="text-xl opacity-90">Explore the sacred beauty of दसौती मंदीर</p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-6 py-2 rounded-lg font-bold transition ${
                  selectedCategory === category
                    ? 'bg-temple-gold text-temple-dark'
                    : 'bg-white text-temple-dark border-2 border-temple-gold hover:bg-temple-gold hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-4">
            {filteredImages.length} photo{filteredImages.length !== 1 ? 's' : ''} in {selectedCategory === 'All' ? 'Gallery' : selectedCategory}
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {filteredImages.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedImage(item)}
                  className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer transform hover:scale-105"
                >
                  <div className="relative w-full h-64 bg-gray-200 overflow-hidden group">
                    <img
                      src={item.image}
                      alt={item.alt}
                      onError={handleImageError}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition duration-300 flex items-center justify-center">
                      <button className="text-white text-4xl opacity-0 group-hover:opacity-100 transition">👁️</button>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-temple-dark text-lg mb-1">{item.title}</h3>
                    <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                    <span className="inline-block bg-temple-gold text-temple-dark text-xs px-3 py-1 rounded-full font-semibold">
                      {item.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">No photos found in this category</p>
            </div>
          )}
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-96 overflow-auto">
            <div className="sticky top-0 p-4 flex justify-between items-center border-b bg-white">
              <div>
                <h3 className="text-2xl font-bold text-temple-dark">{selectedImage.title}</h3>
                <p className="text-gray-600 text-sm">{selectedImage.description}</p>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="text-3xl text-gray-600 hover:text-temple-dark transition"
              >
                ✕
              </button>
            </div>
            <div className="w-full bg-gray-100 flex items-center justify-center">
              <img
                src={selectedImage.image}
                alt={selectedImage.alt}
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.classList.add('bg-gradient-to-br', 'from-temple-dark', 'via-temple-saffron', 'to-temple-gold')
                }}
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="p-6 space-y-4">
              <div>
                <span className="inline-block bg-temple-gold text-temple-dark px-4 py-2 rounded-lg font-semibold mb-4">
                  {selectedImage.category}
                </span>
              </div>
              <div>
                <h4 className="font-bold text-temple-dark mb-2">About this photo:</h4>
                <p className="text-gray-700 leading-relaxed">{selectedImage.description}</p>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id)
                    if (currentIndex > 0) {
                      setSelectedImage(filteredImages[currentIndex - 1])
                    }
                  }}
                  disabled={filteredImages.findIndex(img => img.id === selectedImage.id) === 0}
                  className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-bold hover:bg-gray-300 transition disabled:opacity-50"
                >
                  ← Previous
                </button>
                <button
                  onClick={() => {
                    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id)
                    if (currentIndex < filteredImages.length - 1) {
                      setSelectedImage(filteredImages[currentIndex + 1])
                    }
                  }}
                  disabled={filteredImages.findIndex(img => img.id === selectedImage.id) === filteredImages.length - 1}
                  className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-bold hover:bg-gray-300 transition disabled:opacity-50"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-temple-dark mb-6">Share Your Moments</h2>
          <p className="text-gray-600 mb-8">Captured a special moment at दसौती मंदीर? Share your photos with our community and inspire others!</p>
          <button className="bg-temple-gold text-temple-dark px-8 py-3 rounded-lg font-bold hover:bg-temple-saffron transition transform hover:scale-105">
            📸 Upload Your Photo
          </button>
        </div>
      </section>

      {/* Photo Stats */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="bg-gradient-to-br from-temple-gold to-temple-saffron p-6 rounded-lg text-white">
              <div className="text-4xl font-bold mb-2">{galleryImages.length}</div>
              <p>Total Photos</p>
            </div>
            <div className="bg-gradient-to-br from-temple-saffron to-temple-dark p-6 rounded-lg text-white">
              <div className="text-4xl font-bold mb-2">{getCategories().length}</div>
              <p>Categories</p>
            </div>
            <div className="bg-gradient-to-br from-temple-dark to-temple-gold p-6 rounded-lg text-white">
              <div className="text-4xl font-bold mb-2">📸</div>
              <p>User Uploads</p>
            </div>
            <div className="bg-gradient-to-br from-temple-gold to-temple-dark p-6 rounded-lg text-white">
              <div className="text-4xl font-bold mb-2">🌟</div>
              <p>Community</p>
            </div>
          </div>
        </div>
      </section>

      {/* Get in Touch Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-temple-dark mb-6">Get in Touch</h2>
          <p className="text-gray-600 mb-8">Have questions about our gallery or want to contribute? Reach out to us!</p>
          
          <div className="bg-white p-8 rounded-lg shadow-lg inline-block">
            <p className="text-lg font-semibold text-temple-dark mb-4">📞 Contact Shri Anand Kumar</p>
            <a
              href="tel:+917903396071"
              className="inline-block bg-temple-gold text-temple-dark px-8 py-3 rounded-lg font-bold hover:bg-temple-saffron transition transform hover:scale-105"
            >
              +91 7903396071
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
