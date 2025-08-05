import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ManageExams() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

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

  const deleteExam = (examId) => {
    if (window.confirm('Are you sure you want to delete this exam?')) {
      axios.delete(`http://localhost:8080/api/exams/${examId}`)
        .then(() => {
          setExams(prev => prev.filter(exam => exam._id !== examId));
        })
        .catch(() => {
          alert('Failed to delete exam');
        });
    }
  };

  // Filter exams by search term (case-insensitive)
  const filteredExams = exams.filter(exam =>
    exam.examName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <p>Loading exams...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div style={{ padding: '20px' }}>
      
      <h2>Manage Exams (Delete Exams) <button
  onClick={() => {
    localStorage.clear();
    alert('All local storage data has been cleared.');
    window.location.reload(); // optional refresh
  }}
>
  Full Reset
</button></h2>

      <input
        type="text"
        placeholder="Search exams by name..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        style={{
          padding: '8px',
          width: '100%',
          maxWidth: '400px',
          marginBottom: '20px',
          borderRadius: '4px',
          border: '1px solid #ccc',
          fontSize: '16px',
        }}
      />

      {filteredExams.length === 0 ? (
        <p>No exams found.</p>
      ) : (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {filteredExams.map(exam => (
            <li key={exam._id} style={{
              border: '1px solid #ccc',
              borderRadius: '8px',
              padding: '15px',
              marginBottom: '10px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <div>
                <h3>{exam.examName}</h3>
                <p>Duration: {exam.duration} minutes</p>
                <p>Total Marks: {exam.totalMarks}</p>
              </div>
              <button
                onClick={() => deleteExam(exam._id)}
                style={{
                  backgroundColor: 'red',
                  color: 'white',
                  border: 'none',
                  padding: '8px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ManageExams;
