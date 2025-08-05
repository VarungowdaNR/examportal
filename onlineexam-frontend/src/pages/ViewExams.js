import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ViewExams({ user }) {  // receive user as a prop
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8080/api/exams')
      .then(response => {
        setExams(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch exams.');
        setLoading(false);
      });
  }, []);

  const handleTakeExam = (examId) => {
    navigate(`/take-exam/${examId}`);
  };


  return (
    <div style={{ padding: '20px' }}>
      <h2>All Created Exams</h2>
      {loading && <p>Loading exams...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && exams.length === 0 && <p>No exams found.</p>}

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {exams.map(exam => (
          <li key={exam._id} style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '15px',
            marginBottom: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            cursor: 'pointer'
          }}>
            <div onClick={() => handleTakeExam(exam._id)} style={{ flexGrow: 1 }}>
              <h3>{exam.examName}</h3>
              <p><strong>Exam ID:</strong> {exam._id}</p>  
              <p>Duration: {exam.duration} minutes</p>
              <p>Total Marks: {exam.totalMarks}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleTakeExam(exam._id);
                }}
                style={{
                  backgroundColor: 'green',
                  color: 'white',
                  border: 'none',
                  padding: '8px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Take Exam
              </button>

        
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ViewExams;
