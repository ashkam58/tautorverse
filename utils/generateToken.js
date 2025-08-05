// utils/generateToken.js
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  // jwt.sign() creates the token.
  // It takes the payload (the data we want to store), the secret, and options.
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // The token will expire in 30 days
  });
};

module.exports = generateToken;