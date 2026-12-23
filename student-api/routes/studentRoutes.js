const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');

const router = express.Router();
const FIELDS = ['name', 'age', 'course', 'branch'];

const isObject = (body) => body && typeof body === 'object' && !Array.isArray(body);

// Reject malformed MongoDB IDs before querying
router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid student ID' });
  }
  next();
});

// CREATE
router.post('/', async (req, res, next) => {
  try {
    if (!isObject(req.body)) {
      return res.status(400).json({ message: 'Request body must be a JSON object' });
    }
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    next(err);
  }
});

// READ
router.get('/', async (req, res, next) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    next(err);
  }
});

// UPDATE
router.put('/:id', async (req, res, next) => {
  try {
    const body = isObject(req.body) ? req.body : {};
    const updates = Object.fromEntries(
      FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]])
    );
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'Provide at least one of: ' + FIELDS.join(', ') });
    }
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json(student);
  } catch (err) {
    next(err);
  }
});

// DELETE
router.delete('/:id', async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json({ message: 'Student deleted successfully' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
