const express = require('express');
const Task = require('../models/Task');
const { authenticate, isStaffOrAdmin } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/tasks
// @desc    Get all tasks
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const { assignedTo, status } = req.query;
    const filters = {};

    if (assignedTo) {
      filters.assignedTo = assignedTo;
    }

    if (status && status !== 'all') {
      filters.status = status;
    }

    const tasks = await Task.findAll(filters);
    res.json(tasks);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/tasks/:id
// @desc    Get task by ID
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/tasks
// @desc    Create task
// @access  Private (Staff/Admin)
router.post('/', authenticate, isStaffOrAdmin, async (req, res) => {
  try {
    const taskData = {
      ...req.body,
      assignedBy: req.user.id
    };
    const task = await Task.create(taskData);
    res.status(201).json(task);
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   PUT /api/tasks/:id
// @desc    Update task
// @access  Private
router.put('/:id', authenticate, async (req, res) => {
  try {
    const task = await Task.update(req.params.id, req.body);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

