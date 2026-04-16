import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="bg-temple-dark shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-temple-gold rounded-full flex items-center justify-center">
              <span className="text-temple-dark font-bold text-xl">🕉️</span>
            </div>
            <span className="text-white font-bold text-lg hidden sm:inline">Dasauti Mandir</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-white hover:text-temple-gold transition">Home</Link>
            <Link to="/about" className="text-white hover:text-temple-gold transition">About</Link>
            <Link to="/gardhgrih" className="text-white hover:text-temple-gold transition">Garbh Grih</Link>
            <Link to="/gallery" className="text-white hover:text-temple-gold transition">Gallery</Link>
            <Link to="/location" className="text-white hover:text-temple-gold transition">Location</Link>
            <Link to="/contact" className="text-white hover:text-temple-gold transition">Contact</Link>
          </div>

          {/* Donate Button */}
          <Link to="/donate" className="hidden md:block bg-temple-gold text-temple-dark px-6 py-2 rounded-lg font-bold hover:bg-temple-saffron transition">
            Donate
          </Link>

          {/* Mobile Menu Button */}
          <button onClick={toggleMenu} className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block text-white hover:text-temple-gold py-2">Home</Link>
            <Link to="/about" className="block text-white hover:text-temple-gold py-2">About</Link>
            <Link to="/gardhgrih" className="block text-white hover:text-temple-gold py-2">Garbh Grih</Link>
            <Link to="/gallery" className="block text-white hover:text-temple-gold py-2">Gallery</Link>
            <Link to="/location" className="block text-white hover:text-temple-gold py-2">Location</Link>
            <Link to="/contact" className="block text-white hover:text-temple-gold py-2">Contact</Link>
            <Link to="/donate" className="block bg-temple-gold text-temple-dark px-4 py-2 rounded-lg font-bold">Donate</Link>
          </div>
        )}
      </div>
    </nav>
  )
}
