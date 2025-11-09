const express = require('express');
const Visit = require('../models/Visit');
const { authenticate, isStaffOrAdmin } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/visits
// @desc    Get all visits
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const { parentId, assignedStaff, status } = req.query;
    const filters = {};

    if (parentId) {
      filters.parentId = parentId;
    }

    if (assignedStaff) {
      filters.assignedStaff = assignedStaff;
    }

    if (status && status !== 'all') {
      filters.status = status;
    }

    const visits = await Visit.findAll(filters);
    res.json(visits);
  } catch (error) {
    console.error('Get visits error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/visits/:id
// @desc    Get visit by ID
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
  try {
    const visit = await Visit.findById(req.params.id);

    if (!visit) {
      return res.status(404).json({ error: 'Visit not found' });
    }

    res.json(visit);
  } catch (error) {
    console.error('Get visit error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/visits
// @desc    Schedule visit
// @access  Private (Staff/Admin)
router.post('/', authenticate, isStaffOrAdmin, async (req, res) => {
  try {
    const visit = await Visit.create(req.body);
    res.status(201).json(visit);
  } catch (error) {
    console.error('Create visit error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   PUT /api/visits/:id
// @desc    Update visit
// @access  Private
router.put('/:id', authenticate, async (req, res) => {
  try {
    const visit = await Visit.update(req.params.id, req.body);

    if (!visit) {
      return res.status(404).json({ error: 'Visit not found' });
    }

    res.json(visit);
  } catch (error) {
    console.error('Update visit error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

