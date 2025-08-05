const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');


// Import the user controller
const { registerUser, loginUser, getMe, getAllUsers, getUserById } = require('../controllers/userController');


router.route('/')
    .post(registerUser) // Register a new user
    .get(protect, getAllUsers); // Get all users, protected route

// Define the route for user registration
router.post('/', registerUser);
router.post('/login', loginUser);

router.get('/me', protect, getMe);


router.get('/:id', protect, getUserById); // Get user by ID, protected route

// Export the router
module.exports = router;