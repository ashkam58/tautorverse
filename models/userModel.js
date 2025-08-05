// models/userModel.js

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// 1. Create the User Schema
const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true, // No two users can share the same email
      match: [ // A regular expression to validate email format
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: 6, // Enforce a minimum password length
    },
    role: {
      type: String,
      required: true,
      enum: ['teacher', 'parent', 'student'], // Role must be one of these values
      default: 'student',
    },
  },
  {
    // 2. Add timestamps
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

// 3. Mongoose Middleware to hash password before saving
// This function will run right before a new user document is saved to the database
userSchema.pre('save', async function (next) {
  // 'this' refers to the user document that is about to be saved
  
  // Only run this function if password was actually modified
  if (!this.isModified('password')) {
    next();
  }

  // Generate a "salt" to add randomness to the hash
  const salt = await bcrypt.genSalt(10);
  // Hash the password with the salt
  this.password = await bcrypt.hash(this.password, salt);
});

// 4. Create the User model from the schema and export it
module.exports = mongoose.model('User', userSchema);