// routes/homeworkRoutes.js
const express = require('express');
const router = express.Router();
const {
  getHomeworks,
  createHomework,
  updateHomework,
  deleteHomework,
} = require('../controllers/homeworkController');

// We need our gatekeeper middleware for the private routes
const { protect } = require('../middleware/authMiddleware');

// Get all homework is public, creating is private
router.route('/')
  .get(getHomeworks)
  .post(protect, createHomework);

// Updating and deleting a specific homework entry is private
router.route('/:id')
  .put(protect, updateHomework)
  .delete(protect, deleteHomework);

module.exports = router;