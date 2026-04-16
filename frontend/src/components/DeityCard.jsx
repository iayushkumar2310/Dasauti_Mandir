import { useState } from 'react'
import { deities } from '../services/deitiesService'

export default function DeityCard({ deity, isSelected, onSelect }) {
  return (
    <div
      onClick={() => onSelect(deity)}
      className={`cursor-pointer rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:scale-105 ${
        isSelected ? 'ring-4 ring-temple-gold scale-105' : ''
      }`}
    >
      {/* Image */}
      <div className="relative w-full h-64 bg-gradient-to-br from-temple-gold to-temple-saffron overflow-hidden group">
        <img
          src={deity.image}
          alt={deity.name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition duration-300"></div>
      </div>

      {/* Info */}
      <div className="bg-white p-4">
        <div className="mb-2">
          <h3 className="font-bold text-temple-dark text-xl">{deity.name}</h3>
          <p className="text-temple-gold font-semibold text-lg">{deity.sanskrit}</p>
        </div>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{deity.description}</p>
        <div className="flex flex-wrap gap-2">
          {deity.attributes.slice(0, 2).map((attr) => (
            <span key={attr} className="bg-temple-gold bg-opacity-20 text-temple-dark text-xs px-2 py-1 rounded">
              {attr}
            </span>
          ))}
          {deity.attributes.length > 2 && (
            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
              +{deity.attributes.length - 2} more
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
