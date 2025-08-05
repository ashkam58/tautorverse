// controllers/userController.js

const User = require('../models/userModel');


const generateToken = require('../utils/generateToken');

const bcrypt = require('bcryptjs');

// @desc    Register a new user
// @route   POST /api/users
// @access  Public

// @desc get the current user profile
// @route GET /api/users/me
//@access Private

const getMe = async (req, res) => {

    res.status(200).json(req.user);
}
const registerUser = async (req, res) => {
  try {
    // 1. Get the data from the request body
    const { name, email, password, role } = req.body;

    // 2. Validation: Check if all fields are there
    if (!name || !email || !password || !role) {
      res.status(400); // 400 means Bad Request
      throw new Error('Please include all fields');
    }

    // 3. Check if the user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    // 4. Create the new user in the database
    // The password will be automatically hashed by the middleware we wrote in the model
    const user = await User.create({
      name,
      email,
      password,
      role,
    });

    // 5. Send a response back
    if (user) {
      res.status(201).json({ // 201 means something was Created
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }

  } catch (error) {
    // This will catch any errors thrown above and send a response
    res.json({ message: error.message });
  }
};


const loginUser = async (req, res) =>{
    try {
        const { email, password } = req.body;

        // Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            res.status(400);
            throw new Error('Invalid email or password');
        }

        // Check if password matches
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            res.status(400);
            throw new Error('Invalid email or password');
        }

        // Generate token
        const token = generateToken(user._id);

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token, 
        });
    }catch (error) {
        res.status(500).json({ message: error.message });
    }
}


const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password'); // Exclude password from the response
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password'); // Exclude password from the response
        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



module.exports = {
  registerUser,
    loginUser, 
    getMe,
    getAllUsers,
    getUserById
};