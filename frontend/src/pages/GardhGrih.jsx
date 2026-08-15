import { useState } from 'react'
import { deities } from '../services/deitiesService'
import DeityCard from '../components/DeityCard'

export default function GardhGrih() {
  const [selectedDeity, setSelectedDeity] = useState(deities[0])
  const [filteredDeities, setFilteredDeities] = useState(deities)
  const [selectedAttribute, setSelectedAttribute] = useState('All')

  // Get all unique attributes
  const allAttributes = ['All', ...new Set(deities.flatMap(d => d.attributes))]

  const handleAttributeFilter = (attribute) => {
    setSelectedAttribute(attribute)
    if (attribute === 'All') {
      setFilteredDeities(deities)
      setSelectedDeity(deities[0])
    } else {
      const filtered = deities.filter(d => d.attributes.includes(attribute))
      setFilteredDeities(filtered)
      setSelectedDeity(filtered[0])
    }
  }

  return (
    <div className="bg-white">
      {/* Header - Holy Sanctum */}
      <section className="bg-gradient-to-r from-temple-dark via-temple-saffron to-temple-gold text-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <div className="text-8xl mb-4">🕉️</div>
            <h1 className="text-6xl font-bold mb-2">Garbh Grih</h1>
            <h2 className="text-2xl opacity-90 mb-4">गर्भ गृह - Inner Sanctum</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Welcome to the sacred inner chamber of दसौती मंदीर. Here dwell the divine deities whose blessings
              illuminate the lives of countless devotees. Each god and goddess represents different aspects of the 
              supreme divine consciousness.
            </p>
          </div>
        </div>
      </section>

      {/* Attribute Filter */}
      <section className="py-8 bg-gray-50 border-b-4 border-temple-gold">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-gray-600 font-bold mb-4">Filter by Divine Qualities</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {allAttributes.map((attribute) => (
              <button
                key={attribute}
                onClick={() => handleAttributeFilter(attribute)}
                className={`px-6 py-2 rounded-full font-bold transition transform hover:scale-105 ${
                  selectedAttribute === attribute
                    ? 'bg-temple-gold text-temple-dark shadow-lg'
                    : 'bg-white text-temple-dark border-2 border-temple-gold hover:bg-temple-gold hover:text-white'
                }`}
              >
                {attribute}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Deities Grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredDeities.map((deity) => (
              <DeityCard
                key={deity.id}
                deity={deity}
                isSelected={selectedDeity.id === deity.id}
                onSelect={setSelectedDeity}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed View - Main Deity Panel */}
      <section className="py-16 bg-gradient-to-b from-temple-gold from-5% via-white via-50% to-temple-saffron to-95% bg-opacity-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 p-12">
              {/* Image */}
              <div className="flex items-center justify-center">
                <div className="w-full h-96 bg-gradient-to-br from-temple-gold to-temple-saffron rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={selectedDeity.image}
                    alt={selectedDeity.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                </div>
              </div>

              {/* Details */}
              <div className="space-y-6">
                {/* Name */}
                <div className="text-center md:text-left">
                  <h2 className="text-5xl font-bold text-temple-dark mb-2">{selectedDeity.name}</h2>
                  <p className="text-4xl text-temple-gold font-bold">{selectedDeity.sanskrit}</p>
                </div>

                {/* Description */}
                <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-temple-gold">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {selectedDeity.description}
                  </p>
                </div>

                {/* Attributes */}
                <div>
                  <h3 className="text-xl font-bold text-temple-dark mb-3">Divine Qualities</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedDeity.attributes.map((attr) => (
                      <span
                        key={attr}
                        className="bg-temple-gold text-temple-dark px-4 py-2 rounded-full font-semibold"
                      >
                        {attr}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Additional Info */}
                <div className="grid grid-cols-2 gap-6 pt-6 border-t-2 border-temple-gold">
                  <div>
                    <p className="text-sm text-gray-600 font-bold uppercase">Festival</p>
                    <p className="text-lg text-temple-dark font-semibold">{selectedDeity.festival}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-bold uppercase">Sacred Color</p>
                    <p className="text-lg text-temple-dark font-semibold">{selectedDeity.color}</p>
                  </div>
                </div>

                {/* Mantra */}
                <div className="bg-gradient-to-r from-temple-gold to-temple-saffron p-6 rounded-lg">
                  <p className="text-sm text-white font-bold uppercase mb-2">Sacred Mantra</p>
                  <p className="text-2xl font-bold text-white text-center">{selectedDeity.mantra}</p>
                </div>

                {/* Symbolism */}
                <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
                  <p className="text-sm text-blue-700 font-bold uppercase mb-2">Spiritual Significance</p>
                  <p className="text-blue-900 font-semibold">{selectedDeity.symbolism}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Temple Information */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-temple-dark mb-12">Inner Sanctum Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-temple-gold to-temple-saffron p-8 rounded-lg text-white">
              <div className="text-5xl mb-4">🏛️</div>
              <h3 className="text-2xl font-bold mb-3">Sacred Space</h3>
              <p className="opacity-90">
                The Garbh Grih is the holiest part of the temple, accessible only to initiated priests during ritual worship.
              </p>
            </div>

            <div className="bg-gradient-to-br from-temple-saffron to-temple-gold p-8 rounded-lg text-white">
              <div className="text-5xl mb-4">📿</div>
              <h3 className="text-2xl font-bold mb-3">Daily Worship</h3>
              <p className="opacity-90">
                Multiple pujas are performed daily in the inner sanctum. Aarti ceremonies connect devotees to the divine through sacred rituals.
              </p>
            </div>

            <div className="bg-gradient-to-br from-temple-dark to-temple-saffron p-8 rounded-lg text-white">
              <div className="text-5xl mb-4">🙏</div>
              <h3 className="text-2xl font-bold mb-3">Devotion</h3>
              <p className="opacity-90">
                Millions have received blessings from these sacred deities. Your prayers and devotion are always welcomed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Deity Chart */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-temple-dark mb-12">The Eight Divine Presences</h2>
          
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-temple-dark text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-bold">Deity</th>
                  <th className="px-6 py-4 text-left font-bold">Sanskrit</th>
                  <th className="px-6 py-4 text-left font-bold">Festival</th>
                  <th className="px-6 py-4 text-left font-bold">Primary Quality</th>
                </tr>
              </thead>
              <tbody>
                {deities.map((deity) => (
                  <tr
                    key={deity.id}
                    className="border-b border-gray-200 hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => setSelectedDeity(deity)}
                  >
                    <td className="px-6 py-4 font-semibold text-temple-dark">{deity.name}</td>
                    <td className="px-6 py-4 text-temple-gold font-semibold">{deity.sanskrit}</td>
                    <td className="px-6 py-4 text-gray-700">{deity.festival}</td>
                    <td className="px-6 py-4">
                      <span className="bg-temple-gold bg-opacity-20 text-temple-dark px-3 py-1 rounded-full font-semibold text-sm">
                        {deity.attributes[0]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Get in Touch Section */}
      <section className="py-16 bg-gradient-to-r from-temple-dark to-temple-saffron">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Learn More About Our Deities</h2>
          <p className="text-white opacity-90 mb-8">Want to know more about our temple and its divine inhabitants? Contact us for guidance and spiritual counseling.</p>
          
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
