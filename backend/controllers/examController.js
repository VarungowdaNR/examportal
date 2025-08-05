const Exam = require('../models/Exam');

// Create a new exam
exports.createExam = async (req, res) => {
  try {
    const exam = new Exam(req.body);
    await exam.save();
    res.status(201).json(exam);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create exam', details: error });
  }
};

// Get all exams
exports.getAllExams = async (req, res) => {
  try {
    const exams = await Exam.find();
    res.status(200).json(exams);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch exams' });
  }
};

// Search exams by name
exports.searchExams = async (req, res) => {
  const name = req.query.name || '';
  try {
    const exams = await Exam.find({ examName: new RegExp(name, 'i') });
    res.status(200).json(exams);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search exams' });
  }
};


// Get questions by exam ID
exports.getExamQuestions = async (req, res) => {
  const { id } = req.params;
  try {
    const exam = await Exam.findById(id);
    if (!exam) return res.status(404).json({ error: 'Exam not found' });
    res.json(exam.questions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get questions' });
  }
};
