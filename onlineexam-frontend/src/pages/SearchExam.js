import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function SearchExam() {
  const [searchTerm, setSearchTerm] = useState('');
  const [exams, setExams] = useState([]);
  const navigate = useNavigate();

  const handleSearch = useCallback(() => {
    axios.get(`http://localhost:8080/api/exams/search?name=${searchTerm}`)
      .then(response => {
        setExams(response.data);
      })
      .catch(error => {
        console.error('Error fetching exams:', error);
      });
  }, [searchTerm]);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchTerm.trim() !== '') {
        handleSearch();
      } else {
        setExams([]); // clear list if no search term
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm, handleSearch]);

  const handleTakeExam = (examId) => {
    navigate(`/take-exam/${examId}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Search Exams</h2>
      <input
        type="text"
        placeholder="Enter exam name"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        style={{ padding: '10px', width: '300px', marginBottom: '20px' }}
      />
      <button onClick={handleSearch} style={{ padding: '10px' }}>Search</button>

      <ul style={{ listStyleType: 'none', padding: 0, marginTop: '20px' }}>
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
              <p>Duration: {exam.duration} minutes</p>
              <p>Total Marks: {exam.totalMarks}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleTakeExam(exam._id);
              }}
              style={{ backgroundColor: 'green', color: 'white', border: 'none', padding: '8px', borderRadius: '4px' }}
            >
              Take Exam
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchExam;
