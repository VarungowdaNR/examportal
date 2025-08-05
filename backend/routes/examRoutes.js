const express = require('express');
const router = express.Router();
const Exam = require('../models/Exam'); // Make sure you have this model
const examController = require('../controllers/examController');


// POST create new exam
router.post('/', async (req, res) => {
  try {
    const examData = req.body;
    const newExam = new Exam(examData);
    const savedExam = await newExam.save();
    res.status(201).json(savedExam);
  } catch (error) {
    console.error('Error saving exam:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});
  // GET all exams
  router.get('/', async (req, res) => {
  try {
    const exams = await Exam.find();
    res.json(exams);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch exams' });
  }
});


// GET exam by ID
router.get('/:id/questions', async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) return res.status(404).json({ message: 'Exam not found' });

    // ✅ Include duration and questions in response
    res.json({
      examName: exam.examName, 
      duration: exam.duration,
      questions: exam.questions
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});


// In examRoutes.js or wherever your router is:
//search
router.get('/search', examController.searchExams);


  // DELETE exam by ID
router.delete('/:id', async (req, res) => {
  console.log('💻 Backend delete route hit for ID:', req.params.id);
  try {
    const result = await Exam.findByIdAndDelete(req.params.id);
    console.log('💻 Delete result:', result);
    if (!result) {
      return res.status(404).json({ message: 'Exam not found' });
    }
    res.status(200).json({ message: 'Exam deleted successfully' });
  } catch (error) {
    console.error('❌ Backend delete error:', error);
    res.status(500).json({ message: 'Failed to delete exam' });
  }
});




module.exports = router;
