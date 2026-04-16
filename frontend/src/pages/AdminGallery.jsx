import PhotoUploadForm from '../components/PhotoUploadForm'

export default function AdminGallery() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-temple-dark to-temple-saffron text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Admin Gallery Upload</h1>
          <p className="text-xl opacity-90">Manage temple photos and gallery</p>
        </div>
      </section>

      {/* Upload Form */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <PhotoUploadForm />
        </div>
      </section>

      {/* Instructions */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-temple-dark mb-8">Upload Guidelines</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-temple-dark mb-4">✅ Best Practices</h3>
              <ul className="space-y-3 text-gray-700">
                <li>• Use high-quality images (1920x1080 or larger)</li>
                <li>• Ensure proper lighting and composition</li>
                <li>• Include descriptive titles and captions</li>
                <li>• Categorize photos properly</li>
                <li>• Avoid blurry or low-quality photos</li>
                <li>• Respect privacy of individuals</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-temple-dark mb-4">📋 Requirements</h3>
              <ul className="space-y-3 text-gray-700">
                <li>• File size: Max 10MB</li>
                <li>• Format: JPG, PNG, WebP</li>
                <li>• Aspect ratio: Any (auto-fit)</li>
                <li>• Title: Required (max 100 chars)</li>
                <li>• Description: Optional (max 500 chars)</li>
                <li>• Category: Select from predefined list</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 bg-blue-50 border-l-4 border-blue-400 p-6 rounded">
            <h3 className="font-bold text-blue-900 mb-2">💾 Storage Info</h3>
            <p className="text-blue-800">
              All photos are securely stored on Cloudinary CDN with automatic optimization for web viewing. Images are delivered fast globally with automatic compression.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
