const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema(
  {
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
    customerName: String,
    customerPhone: String,
    customerLocation: {
      latitude: Number,
      longitude: Number,
      address: String,
      city: String,
      state: String,
      pincode: String,
    },
    serviceName: String,
    scheduledDate: String,
    scheduledTime: String,
    status: {
      type: String,
      enum: [
        'pending',
        'accepted',
        'on_the_way',
        'arrived',
        'work_started',
        'work_completed',
        'cancelled',
        'rejected',
      ],
      default: 'pending',
    },
    totalAmount: { type: Number, default: 0 },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', BookingSchema);
