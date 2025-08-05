// controllers/resourceController.js

const Resource = require('../models/resourceModel');
const User = require('../models/userModel');

// @desc    Get all resources
// @route   GET /api/resources
// @access  Public
const getResources = async (req, res) => {
  try {
    // We use .populate() to get the name and id of the teacher who posted the resource
    const resources = await Resource.find({}).populate('postedBy', 'name');
    res.status(200).json(resources);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a new resource
// @route   POST /api/resources
// @access  Private (Teachers only)
const createResource = async (req, res) => {
  try {
    // 1. Authorization: Check if the user is a teacher
    if (req.user.role !== 'teacher') {
      res.status(403); // 403 Forbidden
      throw new Error('Not authorized to create a resource. Teachers only.');
    }

    const { title, description, fileUrl, link, resourceType } = req.body;

    if (!title || !description || !resourceType) {
      res.status(400);
      throw new Error('Please provide title, description, and resource type');
    }

    const resource = await Resource.create({
      title,
      description,
      fileUrl,
      link,
      resourceType,
      postedBy: req.user.id, // Link the resource to the logged-in user
    });

    res.status(201).json(resource);
  } catch (error) {
    res.json({ message: error.message });
  }
};

// @desc    Update a resource
// @route   PUT /api/resources/:id
// @access  Private (Owner only)
const updateResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      res.status(404); // 404 Not Found
      throw new Error('Resource not found');
    }
    
    // Check for ownership
    if (resource.postedBy.toString() !== req.user.id) {
        res.status(401); // Unauthorized
        throw new Error('User not authorized to update this resource');
    }

    const updatedResource = await Resource.findByIdAndUpdate(req.params.id, req.body, {
        new: true, // This option returns the document after the update
    });

    res.status(200).json(updatedResource);
  } catch (error) {
      res.json({ message: error.message });
  }
};

// @desc    Delete a resource
// @route   DELETE /api/resources/:id
// @access  Private (Owner only)
const deleteResource = async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            res.status(404);
            throw new Error('Resource not found');
        }

        // Check for ownership
        if (resource.postedBy.toString() !== req.user.id) {
            res.status(401);
            throw new Error('User not authorized to delete this resource');
        }

        await resource.remove();

        res.status(200).json({ id: req.params.id, message: 'Resource removed' });

    } catch (error) {
        res.json({ message: error.message });
    }
};


module.exports = {
  getResources,
  createResource,
  updateResource,
  deleteResource,
};