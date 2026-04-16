// Gallery service with local temple images
// Store images in: frontend/public/gallery/
export const galleryImages = [
  {
    id: 1,
    title: 'Temple Entrance',
    description: 'The main entrance of Dasauti Mandir with traditional architecture',
    category: 'Architecture',
    image: '/gallery/01-entrance.jpg',
    alt: 'Dasauti Mandir entrance'
  },
  {
    id: 2,
    title: 'Main Prayer Hall',
    description: 'Sacred prayer hall where devotees gather for daily rituals',
    category: 'Interior',
    image: '/gallery/02-prayer-hall.jpg',
    alt: 'Main prayer hall'
  },
  {
    id: 3,
    title: 'Evening Aarti',
    description: 'Evening religious ceremony with devotees lighting lamps',
    category: 'Rituals',
    image: '/gallery/03-aarti.jpg',
    alt: 'Evening aarti ceremony'
  },
  {
    id: 4,
    title: 'Festival Celebration',
    description: 'Temple decorated beautifully during major Hindu festivals',
    category: 'Events',
    image: '/gallery/04-festival.jpg',
    alt: 'Festival celebration'
  },
  {
    id: 5,
    title: 'Sacred Deity',
    description: 'The sacred deity statue in the inner sanctum of the temple',
    category: 'Deity',
    image: '/gallery/05-deity.jpg',
    alt: 'Sacred deity'
  },
  {
    id: 6,
    title: 'Community Gathering',
    description: 'Devotees and community members gathered for temple events',
    category: 'Community',
    image: '/gallery/06-community.jpg',
    alt: 'Community gathering'
  },
  {
    id: 7,
    title: 'Temple Courtyard',
    description: 'The spacious courtyard for congregational prayers',
    category: 'Architecture',
    image: '/gallery/07-courtyard.jpg',
    alt: 'Temple courtyard'
  },
  {
    id: 8,
    title: 'Night View',
    description: 'The beautifully illuminated temple at night',
    category: 'Architecture',
    image: '/gallery/08-night-view.jpg',
    alt: 'Temple night view'
  },
  {
    id: 9,
    title: 'Donation Hall',
    description: 'The donation counter and prayer materials area',
    category: 'Interior',
    image: '/gallery/09-donation-hall.jpg',
    alt: 'Donation hall'
  }
]

export const getGalleryByCategory = (category) => {
  if (!category) return galleryImages
  return galleryImages.filter(image => image.category === category)
}

export const getCategories = () => {
  return [...new Set(galleryImages.map(image => image.category))]
}

export const getImageById = (id) => {
  return galleryImages.find(image => image.id === id)
}
