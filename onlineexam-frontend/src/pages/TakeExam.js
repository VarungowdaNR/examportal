import React, { useEffect, useState, useRef, useCallback } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import './TakeExam.css';

function TakeExam() {
  const { examId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [duration, setDuration] = useState(0); // duration in minutes
  const [timeLeft, setTimeLeft] = useState(0); // time left in seconds
  const timerRef = useRef(null);



  useEffect(() => {
    // Fetch exam questions AND duration
    axios
      .get(`http://localhost:8080/api/exams/${examId}/questions`)
      .then((response) => {
        const data = response.data;
        setQuestions(data.questions || data); // Adjust based on your API response shape
        setDuration(data.duration || 0);
        setTimeLeft((data.duration || 0) * 60);
      })
      .catch((error) => console.error('Error fetching questions:', error));
  }, [examId]);

  const handleSubmit = useCallback(() => {
  clearTimeout(timerRef.current);

  let correctCount = 0;
  questions.forEach((q) => {
    const qid = q._id || q.id;
    const selectedAnswer = answers[qid]?.trim();

    if (q.questionType === 'MCQ') {
      const correctIndex = 'ABCD'.indexOf(q.correctOption);
      const correctAnswer = q.options[correctIndex]?.trim();
      if (selectedAnswer === correctAnswer) {
        correctCount++;
      }
    } else if (q.questionType === 'TRUE_FALSE' || q.questionType === 'TrueFalse') {
      const normalizedUser = selectedAnswer?.toLowerCase();
      const normalizedCorrect = q.correctOption?.trim().toLowerCase();
      if (normalizedUser === normalizedCorrect) {
        correctCount++;
      }
    }
  });

  setScore(correctCount);
  setSubmitted(true);

  // 🆕 Save result to localStorage
const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));

const result = {
  username: loggedInUser?.username || 'Anonymous',
  examId,
  score: correctCount,
  total: questions.length,
  timestamp: new Date().toISOString(),
};
const existing = JSON.parse(localStorage.getItem('examHistory')) || [];
localStorage.setItem('examHistory', JSON.stringify([...existing, result]));

}, [answers, questions, examId]);


  useEffect(() => {
    // Timer countdown effect
    if (timeLeft <= 0 && duration > 0 && !submitted) {
      handleSubmit(); // Auto submit when time is up
      return;
    }
    if (timeLeft > 0 && !submitted) {
      timerRef.current = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    }
    return () => clearTimeout(timerRef.current);
  }, [timeLeft, submitted, duration, handleSubmit]);

  const handleOptionChange = (questionId, selectedOption) => {
    setAnswers((prev) => ({ ...prev, [questionId]: selectedOption }));
  };

  const getResultMessage = () => {
    const total = questions.length;
    const percentage = (score / total) * 100;

    if (percentage === 100) {
      return "Perfect score! Excellent work! 🎉";
    } else if (percentage >= 80) {
      return "Great job! You have a strong understanding.";
    } else if (percentage >= 50) {
      return "Good effort! Keep practicing to improve.";
    } else {
      return "Don't worry, try again and you'll get better!";
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    setTimeLeft(duration * 60);
  };

  // Format time left as mm:ss
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="TakeExam-container">
      <h2 className="TakeExam-title">Take Exam</h2>
      
      {!submitted && (
  <div className="timer">
    Time Remaining: {formatTime(timeLeft)}
  </div>
)}


      {submitted ? (
        <div className="result-container">
          <h3>Result</h3>
          <p>
            You scored <strong>{score}</strong> out of <strong>{questions.length}</strong>
          </p>
          <p className="result-message">{getResultMessage()}</p>
          <button className="retake-button" onClick={handleRetake}>
            Retake Exam
          </button>
        </div>
      ) : (
        <>
          {questions.map((q, index) => {
            const qid = q._id || q.id;
            return (
              <div key={qid} className="question-card">
                <p className="question-text">
                  <strong>Q{index + 1}:</strong> {q.questionText}
                </p>

                <div className="options-container">
                  {q.questionType === 'MCQ' &&
                    q.options.map((option, i) => (
                      <label key={i} className="option-label">
                        <input
                          type="radio"
                          name={`question-${qid}`}
                          value={option}
                          onChange={() => handleOptionChange(qid, option)}
                          checked={answers[qid] === option}
                        />
                        {`${'ABCD'[i]}. ${option}`}
                      </label>
                    ))}

                  {(q.questionType === 'TRUE_FALSE' || q.questionType === 'TrueFalse') &&
                    ['True', 'False'].map((option) => (
                      <label key={option} className="option-label">
                        <input
                          type="radio"
                          name={`question-${qid}`}
                          value={option}
                          onChange={() => handleOptionChange(qid, option)}
                          checked={answers[qid] === option}
                        />
                        {option}
                      </label>
                    ))}
                </div>
              </div>
            );
          })}

          <div className="submit-button-container">
            <button className="submit-button" onClick={handleSubmit}>
              Submit Exam
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TakeExam;
