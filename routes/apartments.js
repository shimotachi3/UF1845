const express = require('express');
const router = express.Router();
const Apartment = require('../models/Apartment');

router.get('/', async (req, res) => {
  const apartments = await Apartment.find({ deleted: false });
  res.render('index', { apartments });
});

router.get('/admin/apartment/add-new', (req, res) => {
  res.render('new');
});

router.post('/admin/apartment/add-new', async (req, res) => {
  const {
    title, description, rules, rooms, beds, bathrooms,
    photoUrls, photoDescs, mainPhoto,
    pricePerNight, capacity, squareMeters,
    province, city, gps,
    airConditioning, heating, accessible, tv, kitchen, internet
  } = req.body;

  const photos = photoUrls.map((url, i) => ({
    url,
    description: photoDescs[i],
    isMain: mainPhoto === String(i)
  }));

  const invalidUrl = photoUrls.some(url => url && !/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(url));
  if (invalidUrl) {
    return res.send("Error: Una de les imatges té un format invàlid.");
  }

  const newApartment = new Apartment({
    title, description, rules,
    rooms, beds, bathrooms,
    photos,
    pricePerNight, capacity, squareMeters,
    services: {
      airConditioning: !!airConditioning,
      heating: !!heating,
      accessible: !!accessible,
      tv: !!tv,
      kitchen: !!kitchen,
      internet: !!internet
    },
    location: { province, city, gps }
  });

  await newApartment.save();
  res.redirect('/');
});

router.get('/apartment/:id', async (req, res) => {
  const apartment = await Apartment.findById(req.params.id);
  res.render('detail', { apartment });
});

module.exports = router;
