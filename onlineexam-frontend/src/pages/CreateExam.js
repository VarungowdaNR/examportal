import React, { useState } from 'react';
import './CreateExam.css';

function CreateExam() {
  const [formData, setFormData] = useState({
    examName: '',
    duration: '',
    totalMarks: '',
    questions: [{
      questionText: '',
      questionType: 'MCQ',
      options: ['', '', '', ''],
      correctOption: '',
    }],
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleQuestionChange = (index, field, value) => {
    const updatedQuestions = [...formData.questions];
    if (field === 'questionText' || field === 'correctOption' || field === 'questionType') {
      updatedQuestions[index][field] = value;
    } else {
      updatedQuestions[index].options[field] = value;
    }
    setFormData({ ...formData, questions: updatedQuestions });
  };

  const addQuestion = () => {
    setFormData({
      ...formData,
      questions: [
        ...formData.questions,
        {
          questionText: '',
          questionType: 'MCQ',
          options: ['', '', '', ''],
          correctOption: '',
        }
      ],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/exams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      alert('Exam created successfully!');
      console.log('Created exam:', data);
      setFormData({
        examName: '',
        duration: '',
        totalMarks: '',
        questions: [{
          questionText: '',
          questionType: 'MCQ',
          options: ['', '', '', ''],
          correctOption: '',
        }],
      });
    } catch (err) {
      console.error('Error creating exam:', err);
    }
  };

  return (
    <div className="create-exam-container">
      <h2>Create Exam</h2>
      <form onSubmit={handleSubmit}>
        <label>Exam Name:</label>
        <input type="text" name="examName" value={formData.examName} onChange={handleChange} required />

        <label>Duration (in minutes):</label>
        <input type="number" name="duration" value={formData.duration} onChange={handleChange} required />

        <label>Total Marks:</label>
        <input type="number" name="totalMarks" value={formData.totalMarks} onChange={handleChange} required />

        {formData.questions.map((question, qIndex) => (
          <div key={qIndex} className="question-block">
            <label>Question {qIndex + 1}:</label>
            <input
              type="text"
              value={question.questionText}
              onChange={(e) => handleQuestionChange(qIndex, 'questionText', e.target.value)}
              required
            />

            <label>Question Type:</label>
            <select
              value={question.questionType}
              onChange={(e) => handleQuestionChange(qIndex, 'questionType', e.target.value)}
            >
              <option value="MCQ">Multiple Choice</option>
              <option value="TRUE_FALSE">True/False</option>
            
            </select>

            {question.questionType === 'MCQ' && ['A', 'B', 'C', 'D'].map((opt, i) => (
              <div key={i}>
                <label>Option {opt}:</label>
                <input
                  type="text"
                  value={question.options[i]}
                  onChange={(e) => handleQuestionChange(qIndex, i, e.target.value)}
                  required
                />
              </div>
            ))}

            {question.questionType === 'TRUE_FALSE' && (
              <div>
                <label>Correct Option (True/False):</label>
                <select
                  value={question.correctOption}
                  onChange={(e) => handleQuestionChange(qIndex, 'correctOption', e.target.value)}
                  required
                >
                  <option value="">Select</option>
                  <option value="True">True</option>
                  <option value="False">False</option>
                </select>
              </div>
            )}

          

            {question.questionType === 'MCQ' && (
              <div>
                <label>Correct Option (A/B/C/D):</label>
                <input
                  type="text"
                  value={question.correctOption}
                  onChange={(e) => handleQuestionChange(qIndex, 'correctOption', e.target.value)}
                  required
                />
              </div>
            )}
          </div>
        ))}

        <button type="button" onClick={addQuestion}>Add Question</button>
        <button type="submit">Submit Exam</button>
      </form>
    </div>
  );
}

export default CreateExam;
