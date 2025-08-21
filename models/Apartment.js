const mongoose = require('mongoose');

const photoSchema = new mongoose.Schema({
  url: String,
  description: String,
  isMain: Boolean
});

const apartmentSchema = new mongoose.Schema({
  title: String,
  description: String,
  rules: String,
  rooms: Number,
  beds: Number,
  bathrooms: Number,
  photos: [photoSchema],
  pricePerNight: Number,
  capacity: Number,
  squareMeters: Number,
  services: {
    airConditioning: Boolean,
    heating: Boolean,
    accessible: Boolean,
    tv: Boolean,
    kitchen: Boolean,
    internet: Boolean
  },
  location: {
    province: String,
    city: String,
    gps: String
  },
  deleted: { type: Boolean, default: false }
});

module.exports = mongoose.model('Apartment', apartmentSchema);
