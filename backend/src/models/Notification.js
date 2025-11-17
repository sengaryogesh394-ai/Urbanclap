const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema(
  {
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
    title: String,
    body: String,
    type: {
      type: String,
      enum: [
        'booking_request',
        'booking_cancelled',
        'payment_received',
        'rating_received',
        'admin_announcement',
        'chat_message',
        'payout_processed',
        'info',
      ],
    },
    data: { type: Object },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', NotificationSchema);
