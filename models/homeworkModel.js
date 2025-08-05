// models/homeworkModel.js
const mongoose = require('mongoose');

const homeworkSchema = mongoose.Schema(
  {
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User', // This will be the ID of the student
    },
    title: {
      type: String,
      required: [true, 'Please add a title for the homework'],
    },
    description: {
      type: String,
    },
    subject: {
      type: String,
      required: [true, 'Please add a subject'],
    },
    // In the future, we could add a field for comments or feedback
    // comments: [ { user: {type: mongoose.Schema.Types.ObjectId, ref: 'User'}, text: String } ]
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Homework', homeworkSchema);