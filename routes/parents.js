const express = require('express');
const Parent = require('../models/Parent');
const { authenticate, isStaffOrAdmin } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/parents
// @desc    Get all parents
// @access  Private (Staff/Admin)
router.get('/', authenticate, isStaffOrAdmin, async (req, res) => {
  try {
    const { status } = req.query;
    const filters = {};

    if (status && status !== 'all') {
      filters.status = status;
    }

    const parents = await Parent.findAll(filters);
    res.json(parents);
  } catch (error) {
    console.error('Get parents error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/parents/:id
// @desc    Get parent by ID
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
  try {
    const parent = await Parent.findById(req.params.id);

    if (!parent) {
      return res.status(404).json({ error: 'Parent not found' });
    }

    res.json(parent);
  } catch (error) {
    console.error('Get parent error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   PUT /api/parents/:id
// @desc    Update parent
// @access  Private
router.put('/:id', authenticate, async (req, res) => {
  try {
    const parent = await Parent.update(req.params.id, req.body);

    if (!parent) {
      return res.status(404).json({ error: 'Parent not found' });
    }

    res.json(parent);
  } catch (error) {
    console.error('Update parent error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

