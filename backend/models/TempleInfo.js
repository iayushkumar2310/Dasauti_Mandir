// Temple Info Model
import mongoose from 'mongoose'

const templeInfoSchema = new mongoose.Schema({
  name: {
    type: String,
    default: 'Dasauti Mandir'
  },
  description: {
    type: String
  },
  location: {
    address: String,
    city: String,
    state: String,
    zipCode: String,
    latitude: Number,
    longitude: Number
  },
  contact: {
    phone: String,
    email: String,
    website: String
  },
  openingHours: {
    monday: String,
    tuesday: String,
    wednesday: String,
    thursday: String,
    friday: String,
    saturday: String,
    sunday: String
  },
  socialMedia: {
    instagram: String,
    facebook: String,
    twitter: String
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

export default mongoose.model('TempleInfo', templeInfoSchema)
