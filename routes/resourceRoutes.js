// routes/resourceRoutes.js
const express = require('express');
const router = express.Router();
const {
  getResources,
  createResource,
  updateResource,
  deleteResource,
} = require('../controllers/resourceController');

const { protect } = require('../middleware/authMiddleware');

// Chaining routes for the same endpoint
router.route('/')
  .get(getResources) // Anyone can get resources
  .post(protect, createResource); // Only protected (logged-in) users can create

router.route('/:id')
  .put(protect, updateResource) // Only protected users can update
  .delete(protect, deleteResource); // Only protected users can delete

module.exports = router;