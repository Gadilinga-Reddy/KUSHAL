const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production';

// Verify JWT token
const authenticate = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

// Check if user is admin
const isAdmin = (req, res, next) => {
  if (req.user.type !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

// Check if user is staff or admin
const isStaffOrAdmin = (req, res, next) => {
  if (req.user.type !== 'staff' && req.user.type !== 'admin') {
    return res.status(403).json({ error: 'Staff or admin access required' });
  }
  next();
};

// Check if user is parent
const isParent = (req, res, next) => {
  if (req.user.type !== 'parent') {
    return res.status(403).json({ error: 'Parent access required' });
  }
  next();
};

module.exports = {
  authenticate,
  isAdmin,
  isStaffOrAdmin,
  isParent
};

