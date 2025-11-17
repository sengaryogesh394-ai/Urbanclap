const express = require('express');

const authRoutes = require('./authRoutes');
const bookingRoutes = require('./bookingRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/bookings', bookingRoutes);

router.use('/notifications', (req, res) => {
  res.json({ success: true, data: [], message: 'Notifications stub' });
});

router.use('/earnings', (req, res) => {
  res.json({ success: true, data: {}, message: 'Earnings stub' });
});

router.use('/services', (req, res) => {
  res.json({ success: true, data: [], message: 'Services stub' });
});

router.use('/location', (req, res) => {
  res.json({ success: true, data: [], message: 'Location stub' });
});

module.exports = router;
