import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/deities/01-shiva.jpeg"
            alt="Lord Shiva"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-temple-dark/80"></div>
        </div>

        <div className="relative text-center text-white px-4 z-10">
          <div className="mb-6 flex justify-center">
            <img
              src="/deities/07-shiva11.jpeg"
              alt="Shiva blessing"
              className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-4 border-white/70 shadow-2xl"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">दसौती मंदीर</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">दसौती मंदीर - A Sacred Place of Devotion</p>
          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Welcome to दसौती मंदीर, a historic Hindu temple nestled in the heart of Bihar, dedicated to spirituality, community service, and divine blessings.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
            <Link to="/gallery" className="bg-white text-temple-dark px-8 py-4 rounded-lg font-bold text-lg hover:bg-temple-gold transition transform hover:scale-105">
              Explore Gallery
            </Link>
            <Link to="/about" className="bg-temple-dark border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-temple-dark transition">
              Learn More
            </Link>
          </div>

          <p className="text-sm opacity-75">⏰ Open 24 Hours | 📍 Amba, Bihar</p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-temple-dark">Why Visit दसौती मंदीर?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition transform hover:scale-105">
              <div className="text-5xl mb-4">🙏</div>
              <h3 className="text-xl font-bold mb-3 text-temple-dark">Spiritual Awakening</h3>
              <p className="text-gray-600">
                Experience divine energy and find inner peace at our sacred temple. Join devotees in daily prayers and spiritual practices.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition transform hover:scale-105">
              <div className="text-5xl mb-4">🏛️</div>
              <h3 className="text-xl font-bold mb-3 text-temple-dark">Historical Significance</h3>
              <p className="text-gray-600">
                Explore the rich history and architectural beauty of this historic temple built by Shrisav, a renowned figure in textile business.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition transform hover:scale-105">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold mb-3 text-temple-dark">Community Service</h3>
              <p className="text-gray-600">
                Be part of our mission to serve the community through religious programs, education, and charitable initiatives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-temple-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-temple-gold mb-2">24/7</div>
              <p className="text-lg">Always Open</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-temple-gold mb-2">4.6★</div>
              <p className="text-lg">Google Rating</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-temple-gold mb-2">100+</div>
              <p className="text-lg">Happy Visitors</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-temple-gold mb-2">1986</div>
              <p className="text-lg">Built By Shrisav</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-temple-saffron to-temple-gold">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Experience the Divine Presence</h2>
          <p className="text-xl text-white mb-8">Visit the temple, explore the sacred atmosphere, and connect with the blessings of Lord Shiva.</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link to="/gallery" className="bg-white text-temple-dark px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
              View Gallery
            </Link>
            <Link to="/contact" className="bg-temple-dark text-white px-8 py-3 rounded-lg font-bold hover:bg-black transition">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
