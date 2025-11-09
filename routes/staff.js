const express = require('express');
const Staff = require('../models/Staff');
const { authenticate, isAdmin } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/staff
// @desc    Get all staff
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const staff = await Staff.findAll();
    res.json(staff);
  } catch (error) {
    console.error('Get staff error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/staff/:id
// @desc    Get staff by ID
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);

    if (!staff) {
      return res.status(404).json({ error: 'Staff not found' });
    }

    res.json(staff);
  } catch (error) {
    console.error('Get staff error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/staff
// @desc    Create staff
// @access  Private (Admin)
router.post('/', authenticate, isAdmin, async (req, res) => {
  try {
    const staff = await Staff.create(req.body);
    res.status(201).json(staff);
  } catch (error) {
    console.error('Create staff error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   PUT /api/staff/:id
// @desc    Update staff
// @access  Private (Admin)
router.put('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const staff = await Staff.update(req.params.id, req.body);

    if (!staff) {
      return res.status(404).json({ error: 'Staff not found' });
    }

    res.json(staff);
  } catch (error) {
    console.error('Update staff error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

