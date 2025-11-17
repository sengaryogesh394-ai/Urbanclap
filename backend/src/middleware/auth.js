const jwt = require('jsonwebtoken');
const Vendor = require('../models/Vendor');

async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  console.log('Auth header:', authHeader);

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Not authenticated' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    const vendor = await Vendor.findById(payload.id);

    if (!vendor) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    req.user = vendor;
    next();
  } catch (err) {
    console.error('Auth error', err.message);
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
}

module.exports = authMiddleware;
