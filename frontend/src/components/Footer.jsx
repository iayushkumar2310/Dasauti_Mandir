import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-temple-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-temple-gold font-bold text-lg mb-4">Dasauti Mandir</h3>
            <p className="text-gray-400 text-sm">
              A sacred Hindu temple in Bihar, dedicated to providing spiritual solace and community service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-temple-gold font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-gray-400 hover:text-temple-gold">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-temple-gold">About</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-temple-gold">Gallery</Link></li>
              <li><Link to="/donate" className="text-gray-400 hover:text-temple-gold">Donate</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-temple-gold font-bold text-lg mb-4">Contact</h3>
            <p className="text-gray-400 text-sm mb-2">
              📍 Dadhpa Bigha, Amba, Bihar 824111, India
            </p>
            <p className="text-gray-400 text-sm mb-2">
              ⏰ Open 24 Hours
            </p>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-temple-gold font-bold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="https://facebook.com/DasautiMandir" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-temple-gold transition">
                <span className="text-2xl">f</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-temple-gold transition">
                <span className="text-2xl">📷</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-temple-gold transition">
                <span className="text-2xl">𝕏</span>
              </a>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 my-8" />

        <div className="text-center text-gray-400 text-sm">
          <p>&copy; 2026 Dasauti Mandir. All rights reserved. 🙏</p>
        </div>
      </div>
    </footer>
  )
}
