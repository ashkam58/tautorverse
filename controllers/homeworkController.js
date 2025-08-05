// controllers/homeworkController.js

const Homework = require('../models/homeworkModel');

// @desc    Get all homework submissions
// @route   GET /api/homework
// @access  Public
const getHomeworks = async (req, res) => {
  try {
    // We find all homework and populate it with the student's name and role
    const homeworks = await Homework.find({}).populate('postedBy', 'name role');
    res.status(200).json(homeworks);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a new homework submission
// @route   POST /api/homework
// @access  Private (Students only)
const createHomework = async (req, res) => {
  try {
    // Authorization: Check if the user's role is 'student'
    if (req.user.role !== 'student') {
      res.status(403); // 403 Forbidden
      throw new Error('Not authorized. Only students can post homework.');
    }

    const { title, description, subject } = req.body;

    if (!title || !subject) {
      res.status(400);
      throw new Error('Please provide a title and subject for the homework.');
    }

    const homework = await Homework.create({
      title,
      description,
      subject,
      postedBy: req.user.id, // Link to the logged-in student
    });

    res.status(201).json(homework);
  } catch (error) {
    res.json({ message: error.message });
  }
};

// @desc    Update a homework submission
// @route   PUT /api/homework/:id
// @access  Private (Owner only)
const updateHomework = async (req, res) => {
  try {
    const homework = await Homework.findById(req.params.id);

    if (!homework) {
      res.status(404).json({ message: 'Homework not found' });
    }

    // Ownership Check: Ensure the logged-in user is the one who posted it
    if (homework.postedBy.toString() !== req.user.id) {
      res.status(401);
      throw new Error('User not authorized to update this homework.');
    }

    const updatedHomework = await Homework.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedHomework);

  } catch (error) {
    res.json({ message: error.message });
  }
};

// @desc    Delete a homework submission
// @route   DELETE /api/homework/:id
// @access  Private (Owner only)
const deleteHomework = async (req, res) => {
    try {
        const homework = await Homework.findById(req.params.id);

        if (!homework) {
            res.status(404).json({ message: 'Homework not found' });
        }

        // Ownership Check
        if (homework.postedBy.toString() !== req.user.id) {
            res.status(401);
            throw new Error('User not authorized to delete this homework.');
        }

        await homework.remove();
        res.status(200).json({ id: req.params.id, message: 'Homework removed' });
    } catch (error) {
        res.json({ message: error.message });
    }
};

module.exports = {
  getHomeworks,
  createHomework,
  updateHomework,
  deleteHomework,
};