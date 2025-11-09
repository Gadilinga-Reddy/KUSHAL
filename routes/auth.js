const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const Parent = require('../models/Parent');
const Staff = require('../models/Staff');
const { authenticate } = require('../middleware/auth');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production';

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
};

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, userType } = req.body;

    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Check user type if provided
    if (userType && user.type !== userType) {
      return res.status(401).json({ error: 'Invalid user type' });
    }

    // Get password from database
    const db = require('../config/database');
    const users = await db.query('SELECT password FROM users WHERE id = ?', [user.id]);
    const isMatch = await bcrypt.compare(password, users[0].password);
    
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user.id);

    // Get additional user data based on type
    let userData = { ...user };
    if (user.type === 'parent') {
      const parent = await Parent.findByUserId(user.id);
      if (parent) {
        userData.parent = parent;
      }
    } else if (user.type === 'staff') {
      const staff = await Staff.findByUserId(user.id);
      if (staff) {
        userData.staff = staff;
      }
    }

    res.json({
      token,
      user: userData
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/auth/signup
// @desc    Register new user
// @access  Public
router.post('/signup', [
  body('name').notEmpty().trim(),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('phone').optional().trim(),
  body('userType').isIn(['parent', 'staff'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, phone, caringsId, userType } = req.body;

    // Check if user already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      phone,
      caringsId,
      type: userType
    });

    // Create parent or staff profile
    if (userType === 'parent') {
      await Parent.create({ userId: user.id });
    } else if (userType === 'staff') {
      // Staff profile should be created by admin
      // For now, we'll just create the user
    }

    const token = generateToken(user.id);

    res.status(201).json({
      token,
      user
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get('/me', authenticate, async (req, res) => {
  try {
    let userData = { ...req.user };

    // Get additional data based on user type
    if (req.user.type === 'parent') {
      const parent = await Parent.findByUserId(req.user.id);
      if (parent) {
        userData.parent = parent;
      }
    } else if (req.user.type === 'staff') {
      const staff = await Staff.findByUserId(req.user.id);
      if (staff) {
        userData.staff = staff;
      }
    }

    res.json({ user: userData });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

