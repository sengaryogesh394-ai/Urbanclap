const express = require('express');
const authMiddleware = require('../middleware/auth');
const authController = require('../controllers/authController');

const router = express.Router();

// Public auth endpoints
router.post('/send-otp', authController.sendOTP);
router.post('/verify-otp', authController.verifyOTP);
router.post('/login', authController.loginWithPassword);

// Protected endpoints
router.get('/profile', authMiddleware, authController.getProfile);
router.put('/profile', authMiddleware, authController.updateProfile);
router.patch('/online-status', authMiddleware, authController.updateOnlineStatus);
router.put('/bank-details', authMiddleware, authController.updateBankDetails);
router.put('/services', authMiddleware, authController.updateServices);
router.put('/working-hours', authMiddleware, authController.updateWorkingHours);
router.post('/logout', authMiddleware, authController.logout);

module.exports = router;
