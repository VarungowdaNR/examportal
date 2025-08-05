import React, { useEffect, useState } from 'react';
import './ResultHistory.css';

function ResultHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const allHistory = JSON.parse(localStorage.getItem('examHistory')) || [];
    const user = JSON.parse(localStorage.getItem('loggedInUser'));

    if (user?.role === 'teacher') {
      setHistory(allHistory); // 👨‍🏫 Teacher sees all results
    } else if (user?.role === 'student') {
      const userHistory = allHistory.filter(r => r.username === user.username);
      setHistory(userHistory); // 🎓 Student sees only their own
    }
  }, []);

  return (
    <div className="result-history-container">
      <h2>Exam History</h2>
      {history.length === 0 ? (
        <p>No exam attempts found.</p>
      ) : (
        <ul className="result-list">
          {history.map((res, index) => (
            <li key={index} className="result-item">
              <strong>User:</strong> {res.username} <br />
              <strong>Exam ID:</strong> {res.examId} <br />
              <strong>Score:</strong> {res.score}/{res.total} <br />
              <strong>Date:</strong> {new Date(res.timestamp).toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ResultHistory;
