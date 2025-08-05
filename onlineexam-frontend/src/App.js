import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';

import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CreateExam from './pages/CreateExam';
import SearchExam from './pages/SearchExam';
import ViewExams from './pages/ViewExams';
import About from './pages/About';
import TakeExam from './pages/TakeExam';
import Landing from './pages/Landing'; // Login/Register page
import ManageExams from './pages/ManageExams';
import ResultHistory from './components/ResultHistory';
import './App.css';

function App() {
  const [user, setUser] = useState(null); // user = { username, role: 'student' | 'teacher' }

  return (
    <Router>
      <div className="App">
        {/* Show Navbar only when logged in */}
        {user && <Navbar user={user} />}

        <Routes>
          {/* Public pages */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/landing" element={<Landing setUser={setUser} />} />
          <Route path="/about" element={<About />} />

          {/* Protected pages (login required) */}
          <Route
            path="/home"
            element={user ? <Home user={user} /> : <Navigate to="/landing" />}
          />
          <Route
            path="/create-exam"
            element={user && user.role === 'teacher' ? <CreateExam /> : <Navigate to="/landing" />}
          />
          <Route
            path="/search-exam"
            element={user ? <SearchExam /> : <Navigate to="/landing" />}
          />
          <Route
            path="/view-exams"
            element={user ? <ViewExams /> : <Navigate to="/landing" />}
          />
          <Route
            path="/history"
            element={user ? <ResultHistory /> : <Navigate to="/landing" />}
          />
          <Route
            path="/take-exam/:examId"
            element={user ? <TakeExam /> : <Navigate to="/landing" />}
          />
          <Route
            path="/manage-exams"
            element={user && user.role === 'teacher' ? <ManageExams /> : <Navigate to="/landing" />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
