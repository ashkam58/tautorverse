// models/resourceModel.js

const mongoose = require('mongoose');

const resourceSchema = mongoose.Schema(
  {
    // This creates a connection to the User model
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User', // This tells Mongoose the ObjectId refers to a document in the 'User' collection
    },
    title: {
      type: String,
      required: [true, 'Please add a title for the resource'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    // We can store a URL to a file (e.g., uploaded to a cloud service like Cloudinary or AWS S3)
    fileUrl: {
      type: String,
    },
    link: {
      type: String,
    },
    resourceType: {
      type: String,
      required: true,
      enum: ['video', 'article', 'pdf', 'worksheet', 'link'],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Resource', resourceSchema);