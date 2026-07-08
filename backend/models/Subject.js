const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId, // Links directly to the User collection
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  attended: {
    type: Number,
    default: 0, // New subjects start at 0 attended classes
    min: [0, 'Attended classes cannot be negative!']
  },
  total: {
    type: Number,
    default: 0, // New subjects start at 0 total classes
    min: [0, 'Attended classes cannot be negative!']
  },
  days: {
    type: [String],
    default: [],
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  }
});

module.exports = mongoose.model('Subject', SubjectSchema,'SubjectData');