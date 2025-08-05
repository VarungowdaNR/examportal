const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  questionText: String,
  questionType: String,
  options: [String],
  correctOption: String,
});

const examSchema = new mongoose.Schema({
  examName: { type: String, required: true },
  duration: { type: Number, required: true },
  totalMarks: { type: Number, required: true },
  questions: [questionSchema],
});

module.exports = mongoose.model('Exam', examSchema);
