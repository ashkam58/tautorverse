const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

//
dotenv.config();


// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

app.use('/api/users', require('./routes/userRoutes'));

app.use('/api/resources', require('./routes/resourceRoutes'));

app.use('/api/homework', require('./routes/homeworkRoutes'));
// Routes
app.get('/', (req, res) => {
  res.send('Welcome to TutorVerse Backend!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
