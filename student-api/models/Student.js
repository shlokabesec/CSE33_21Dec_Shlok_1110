const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'name is required'], trim: true },
    age: {
      type: Number,
      required: [true, 'age is required'],
      min: [1, 'age must be at least 1'],
      max: [120, 'age must be at most 120'],
    },
    course: { type: String, required: [true, 'course is required'], trim: true },
    branch: { type: String, required: [true, 'branch is required'], trim: true },
  },
  { versionKey: false }
);

// Model "Student", collection "students"
module.exports = mongoose.model('Student', studentSchema, 'students');
