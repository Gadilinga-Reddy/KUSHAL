const express = require('express');
const Child = require('../models/Child');
const { authenticate, isStaffOrAdmin } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/children
// @desc    Get all children
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const { status, search } = req.query;
    const filters = {};

    if (status && status !== 'all') {
      filters.status = status;
    }

    if (search) {
      filters.search = search;
    }

    const children = await Child.findAll(filters);
    res.json(children);
  } catch (error) {
    console.error('Get children error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/children/:id
// @desc    Get child by ID
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
  try {
    const child = await Child.findById(req.params.id);

    if (!child) {
      return res.status(404).json({ error: 'Child not found' });
    }

    res.json(child);
  } catch (error) {
    console.error('Get child error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/children
// @desc    Create new child
// @access  Private (Staff/Admin)
router.post('/', authenticate, isStaffOrAdmin, async (req, res) => {
  try {
    const child = await Child.create(req.body);
    res.status(201).json(child);
  } catch (error) {
    console.error('Create child error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   PUT /api/children/:id
// @desc    Update child
// @access  Private (Staff/Admin)
router.put('/:id', authenticate, isStaffOrAdmin, async (req, res) => {
  try {
    const child = await Child.update(req.params.id, req.body);

    if (!child) {
      return res.status(404).json({ error: 'Child not found' });
    }

    res.json(child);
  } catch (error) {
    console.error('Update child error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   DELETE /api/children/:id
// @desc    Delete child
// @access  Private (Admin only)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    if (req.user.type !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const deleted = await Child.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Child not found' });
    }

    res.json({ message: 'Child deleted successfully' });
  } catch (error) {
    console.error('Delete child error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

