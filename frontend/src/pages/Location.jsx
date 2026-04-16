export default function Location() {
  const coordinates = {
    lat: 24.6237565,
    lng: 84.288602
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-temple-dark to-temple-saffron text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Location & Directions</h1>
          <p className="text-xl opacity-90">Find us easily and plan your visit</p>
        </div>
      </section>

      {/* Map & Info */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Map */}
            <div className="rounded-lg overflow-hidden shadow-lg">
              <iframe
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3640.1234567890!2d${coordinates.lng}!3d${coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398cf8167e5759df%3A0x42049ff504fd5488!2sDasauti%20Mandir!5e0!3m2!1sen!2sin!4v1234567890`}
              ></iframe>
            </div>

            {/* Information */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-temple-dark mb-4">📍 Address</h3>
                <p className="text-lg text-gray-700">
                  J7FQ+GC5, Dadhpa Bigha<br/>
                  Amba, Bihar 824111<br/>
                  India
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-temple-dark mb-4">⏰ Opening Hours</h3>
                <p className="text-lg text-gray-700">
                  Open 24 Hours All Days<br/>
                  <span className="text-temple-saffron font-bold">Always Accessible</span>
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-temple-dark mb-4">📞 Contact</h3>
                <p className="text-lg text-gray-700 mb-2">
                  Coming soon...
                </p>
                <a 
                  href="https://facebook.com/DasautiMandir" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-temple-gold font-bold hover:text-temple-saffron"
                >
                  Follow on Facebook →
                </a>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-temple-dark mb-4">🚗 Getting Here</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Located in Amba, Bihar</li>
                  <li>✓ Easy access by road</li>
                  <li>✓ Nearby public transport</li>
                  <li>✓ Wheelchair accessible entrance</li>
                </ul>
              </div>

              <div className="pt-4">
                <a
                  href={`https://maps.google.com/?q=${coordinates.lat},${coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-temple-gold text-temple-dark px-6 py-3 rounded-lg font-bold hover:bg-temple-saffron transition"
                >
                  📍 Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Temples */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-temple-dark mb-12">Nearby Temples</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-temple-dark mb-2">Mahade Mandir</h3>
              <p className="text-yellow-500 mb-2">⭐ 4.0 (2 reviews)</p>
              <p className="text-gray-600">Historic temple nearby</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-temple-dark mb-2">Surya Mandir</h3>
              <p className="text-yellow-500 mb-2">⭐ 5.0 (3 reviews)</p>
              <p className="text-gray-600">Sun temple in Dhunda Bigha</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-temple-dark mb-2">Devi Temple</h3>
              <p className="text-yellow-500 mb-2">⭐ 4.0 (1 review)</p>
              <p className="text-gray-600">Goddess temple nearby</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
