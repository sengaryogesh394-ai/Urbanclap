const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Vendor = require('../models/Vendor');

function signToken(vendor) {
  const payload = { id: vendor._id };
  const secret = process.env.JWT_SECRET || 'dev-secret';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign(payload, secret, { expiresIn });
}

exports.sendOTP = async (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({ success: false, message: 'Phone is required' });
  }

  // For development we do not actually send an SMS
  const otp = process.env.OTP_STATIC || '123456';

  console.log(`DEV OTP for ${phone}: ${otp}`);

  return res.json({
    success: true,
    data: null,
    message: 'OTP sent (development mode)',
  });
};

exports.verifyOTP = async (req, res) => {
  const { phone, otp } = req.body;
  const expected = process.env.OTP_STATIC || '123456';

  if (!phone || !otp) {
    return res.status(400).json({ success: false, message: 'Phone and OTP are required' });
  }

  if (otp !== expected) {
    return res.status(400).json({ success: false, message: 'Invalid OTP' });
  }

  let vendor = await Vendor.findOne({ phone });

  if (!vendor) {
    vendor = await Vendor.create({ phone });
  }

  const token = signToken(vendor);

  return res.json({
    success: true,
    data: { token, user: vendor },
    message: 'OTP verified',
  });
};

exports.loginWithPassword = async (req, res) => {
  const { phone, password } = req.body;

  if (!phone || !password) {
    return res.status(400).json({ success: false, message: 'Phone and password are required' });
  }

  const vendor = await Vendor.findOne({ phone });

  if (!vendor || !vendor.passwordHash) {
    return res.status(400).json({ success: false, message: 'Invalid credentials' });
  }

  const isMatch = await bcrypt.compare(password, vendor.passwordHash);

  if (!isMatch) {
    return res.status(400).json({ success: false, message: 'Invalid credentials' });
  }

  const token = signToken(vendor);

  return res.json({
    success: true,
    data: { token, user: vendor },
    message: 'Login successful',
  });
};

exports.getProfile = async (req, res) => {
  return res.json({ success: true, data: req.user, message: 'Profile loaded' });
};

exports.updateProfile = async (req, res) => {
  const { password, ...rest } = req.body;

  const updates = { ...rest };

  if (password) {
    const salt = await bcrypt.genSalt(10);
    updates.passwordHash = await bcrypt.hash(password, salt);
  }

  const vendor = await Vendor.findByIdAndUpdate(req.user._id, updates, {
    new: true,
  });

  return res.json({ success: true, data: vendor, message: 'Profile updated' });
};

exports.updateOnlineStatus = async (req, res) => {
  const { isOnline } = req.body;

  const vendor = await Vendor.findByIdAndUpdate(
    req.user._id,
    { isOnline: !!isOnline },
    { new: true }
  );

  return res.json({ success: true, data: vendor, message: 'Online status updated' });
};

exports.updateBankDetails = async (req, res) => {
  const bankDetails = req.body;

  const vendor = await Vendor.findByIdAndUpdate(
    req.user._id,
    { bankDetails: { ...bankDetails, isVerified: true } },
    { new: true }
  );

  return res.json({ success: true, data: vendor, message: 'Bank details updated' });
};

exports.updateServices = async (req, res) => {
  const { services } = req.body;

  const vendor = await Vendor.findByIdAndUpdate(
    req.user._id,
    { services: services || [] },
    { new: true }
  );

  return res.json({ success: true, data: vendor, message: 'Services updated' });
};

exports.updateWorkingHours = async (req, res) => {
  const workingHours = req.body;

  const vendor = await Vendor.findByIdAndUpdate(
    req.user._id,
    { workingHours },
    { new: true }
  );

  return res.json({ success: true, data: vendor, message: 'Working hours updated' });
};

exports.logout = async (_req, res) => {
  // On mobile we usually just drop the token; nothing to do server-side
  return res.json({ success: true, data: null, message: 'Logged out' });
};
