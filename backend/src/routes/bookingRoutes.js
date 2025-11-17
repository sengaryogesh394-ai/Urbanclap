const express = require('express');
const authMiddleware = require('../middleware/auth');
const bookingController = require('../controllers/bookingController');

const router = express.Router();

// All booking routes require authenticated vendor
router.use(authMiddleware);

router.get('/active', bookingController.getActiveBookings);
router.get('/completed', bookingController.getCompletedBookings);
router.get('/:id', bookingController.getBookingById);
router.post('/:id/accept', bookingController.acceptBooking);
router.post('/:id/reject', bookingController.rejectBooking);
router.patch('/:id/status', bookingController.updateBookingStatus);
router.post('/:id/additional-charges', bookingController.addAdditionalCharges);
router.post('/:id/work-images', bookingController.uploadWorkImages);
router.post('/:id/signature', bookingController.addCustomerSignature);

module.exports = router;
