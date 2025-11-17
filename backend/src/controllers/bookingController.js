const Booking = require('../models/Booking');

// GET /api/bookings/active
exports.getActiveBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ vendor: req.user._id, status: { $ne: 'work_completed' } })
      .sort({ createdAt: -1 });

    res.json({ success: true, data: bookings, message: 'Active bookings loaded' });
  } catch (err) {
    next(err);
  }
};

// GET /api/bookings/completed?page=&limit=
exports.getCompletedBookings = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page || '1', 10);
    const limit = parseInt(req.query.limit || '20', 10);
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Booking.find({ vendor: req.user._id, status: 'work_completed' })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Booking.countDocuments({ vendor: req.user._id, status: 'work_completed' }),
    ]);

    res.json({
      success: true,
      data: {
        data: items,
        total,
        page,
        limit,
        hasMore: skip + items.length < total,
      },
      message: 'Completed bookings loaded',
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/bookings/:id
exports.getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, vendor: req.user._id });

    if (!booking) {
      res.status(404);
      return res.json({ success: false, data: null, message: 'Booking not found' });
    }

    res.json({ success: true, data: booking, message: 'Booking loaded' });
  } catch (err) {
    next(err);
  }
};

// POST /api/bookings/:id/accept
exports.acceptBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.id, vendor: req.user._id },
      { status: 'accepted' },
      { new: true }
    );

    if (!booking) {
      res.status(404);
      return res.json({ success: false, data: null, message: 'Booking not found' });
    }

    res.json({ success: true, data: booking, message: 'Booking accepted' });
  } catch (err) {
    next(err);
  }
};

// POST /api/bookings/:id/reject
exports.rejectBooking = async (req, res, next) => {
  try {
    const { reason } = req.body;

    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.id, vendor: req.user._id },
      { status: 'rejected', cancellationReason: reason || 'Rejected by vendor' },
      { new: true }
    );

    if (!booking) {
      res.status(404);
      return res.json({ success: false, data: null, message: 'Booking not found' });
    }

    res.json({ success: true, data: booking, message: 'Booking rejected' });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/bookings/:id/status
exports.updateBookingStatus = async (req, res, next) => {
  try {
    const { status, location } = req.body;

    const allowedStatuses = [
      'pending',
      'accepted',
      'on_the_way',
      'arrived',
      'work_started',
      'work_completed',
      'cancelled',
      'rejected',
    ];

    if (!allowedStatuses.includes(status)) {
      res.status(400);
      return res.json({ success: false, data: null, message: 'Invalid status' });
    }

    const update = { status };
    if (location) {
      update.vendorLocation = location;
    }

    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.id, vendor: req.user._id },
      update,
      { new: true }
    );

    if (!booking) {
      res.status(404);
      return res.json({ success: false, data: null, message: 'Booking not found' });
    }

    res.json({ success: true, data: booking, message: 'Status updated' });
  } catch (err) {
    next(err);
  }
};

// The following endpoints are stubs so your frontend APIs succeed;
// you can expand them later as needed.

// POST /api/bookings/:id/additional-charges
exports.addAdditionalCharges = async (req, res, next) => {
  try {
    const { charges } = req.body;

    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.id, vendor: req.user._id },
      { $push: { additionalCharges: { $each: charges || [] } } },
      { new: true }
    );

    if (!booking) {
      res.status(404);
      return res.json({ success: false, data: null, message: 'Booking not found' });
    }

    res.json({ success: true, data: booking, message: 'Additional charges added' });
  } catch (err) {
    next(err);
  }
};

// POST /api/bookings/:id/work-images
exports.uploadWorkImages = async (req, res, next) => {
  try {
    const { images } = req.body;

    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.id, vendor: req.user._id },
      { $push: { workImages: { $each: images || [] } } },
      { new: true }
    );

    if (!booking) {
      res.status(404);
      return res.json({ success: false, data: null, message: 'Booking not found' });
    }

    res.json({ success: true, data: booking, message: 'Work images uploaded' });
  } catch (err) {
    next(err);
  }
};

// POST /api/bookings/:id/signature
exports.addCustomerSignature = async (req, res, next) => {
  try {
    const { signature } = req.body;

    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.id, vendor: req.user._id },
      { customerSignature: signature },
      { new: true }
    );

    if (!booking) {
      res.status(404);
      return res.json({ success: false, data: null, message: 'Booking not found' });
    }

    res.json({ success: true, data: booking, message: 'Customer signature saved' });
  } catch (err) {
    next(err);
  }
};
