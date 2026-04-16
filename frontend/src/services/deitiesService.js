// Deities/Gods data with images and descriptions
export const deities = [
  {
    id: 1,
    name: 'Shiva',
    image: '/deities/01-shiva.jpeg',
    sanskrit: 'शिव',
    description: 'Lord Shiva is the supreme god of destruction and recreation, the cosmic dancer. He is the meditator and yogi, symbolizing inner peace, consciousness, and the cycle of creation and destruction. Shiva is represented with a third eye and serpent around his neck, embodying divine power and cosmic energy.',
    attributes: ['Meditation', 'Destruction', 'Consciousness', 'Transformation'],
    festival: 'Maha Shivaratri',
    mantra: 'ॐ नमः शिवाय',
    color: 'White & Blue',
    symbolism: 'Supreme consciousness and spiritual awakening'
  },
  {
    id: 2,
    name: 'Ganesha',
    image: '/deities/02-ganesha.jpeg',
    sanskrit: 'गणेश',
    description: 'Lord Ganesh is the remover of obstacles and the lord of wisdom and beginnings. With his elephant head and affectionate nature, Ganesh is worshipped at the start of all auspicious occasions. He represents intelligence, perseverance, and auspiciousness. Ganesh is the beloved protector of arts and sciences.',
    attributes: ['Wisdom', 'Success', 'Prosperity', 'Obstacle Removal'],
    festival: 'Ganesh Chaturthi',
    mantra: 'ॐ गं गणपतये नमः',
    color: 'Red & Yellow',
    symbolism: 'Remover of all obstacles and keeper of knowledge'
  },
  {
    id: 3,
    name: 'Hanuman',
    image: '/deities/03-hanuman.jpeg',
    sanskrit: 'हनुमान',
    description: 'Lord Hanuman is the symbol of devotion, courage, and strength. The devoted follower of Lord Rama, Hanuman represents unwavering faith, loyalty, and selfless service. He is known for his infinite strength, bravery, and dedication to righteousness. Hanuman embodies the ideal of complete surrender to the divine.',
    attributes: ['Devotion', 'Courage', 'Strength', 'Loyalty'],
    festival: 'Hanuman Jayanti',
    mantra: 'ॐ हनुमते नमः',
    color: 'Saffron & Red',
    symbolism: 'Ultimate devotion and faithful service to the divine'
  },
  {
    id: 4,
    name: 'Parvati',
    image: '/deities/04-parvati.jpeg',
    sanskrit: 'पार्वती',
    description: 'Goddess Parvati is the divine mother and consort of Lord Shiva. She represents nurturing love, compassion, and divine feminine energy. Parvati is celebrated for her unwavering devotion and is the mother of Ganesha and Kartikeya. She symbolizes the power of love and sacrifice in spiritual pursuit.',
    attributes: ['Compassion', 'Love', 'Motherhood', 'Devotion'],
    festival: 'Teej',
    mantra: 'ॐ पार्वत्यै नमः',
    color: 'Yellow & Green',
    symbolism: 'Divine motherhood and unconditional love'
  },
  {
    id: 5,
    name: 'Surya',
    image: '/deities/05-surya.jpeg',
    sanskrit: 'सूर्य',
    description: 'Lord Surya is the god of the sun, representing energy, vitality, and enlightenment. The ancient Vedas revere Surya as one of the supreme deities. He is the source of all light and life, symbolizing consciousness, warmth, and the cycle of time. Surya dispels darkness and brings clarity to life.',
    attributes: ['Energy', 'Vitality', 'Enlightenment', 'Wisdom'],
    festival: 'Chhath Puja',
    mantra: 'ॐ सूर्याय नमः',
    color: 'Orange & Gold',
    symbolism: 'Divine light, energy, and cosmic consciousness'
  },
  {
    id: 6,
    name: 'Shiva (Divine Meditation)',
    image: '/deities/06-shiva1.jpeg',
    sanskrit: 'शिव',
    description: 'Another divine representation of Lord Shiva in meditation, showing the peaceful and transcendent aspect of the supreme god. This form emphasizes Shiva\'s role as the ultimate yogi and the embodiment of inner peace and spiritual attainment.',
    attributes: ['Meditation', 'Peace', 'Transcendence', 'Spiritual Power'],
    festival: 'Maha Shivaratri',
    mantra: 'ॐ नमः शिवाय',
    color: 'White & Blue',
    symbolism: 'Supreme consciousness in meditation'
  },
  {
    id: 7,
    name: 'Shiva (Cosmic Form)',
    image: '/deities/07-shiva11.jpeg',
    sanskrit: 'शिव',
    description: 'The cosmic form of Lord Shiva, representing the infinite and eternal nature of the supreme consciousness. This manifestation shows Shiva\'s dominion over all aspects of creation and destruction, embodying the complete cycle of existence.',
    attributes: ['Infinity', 'Eternity', 'Creation', 'Destruction'],
    festival: 'Maha Shivaratri',
    mantra: 'ॐ नमः शिवाय',
    color: 'White & Blue',
    symbolism: 'Cosmic infinity and eternal consciousness'
  }
]

export const getDeityById = (id) => {
  return deities.find(deity => deity.id === id)
}

export const getDeitiesByAttribute = (attribute) => {
  return deities.filter(deity => deity.attributes.includes(attribute))
}
