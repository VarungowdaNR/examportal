import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

function Landing({ setUser }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (!username || !email || !password) {
      alert('Please fill in all fields');
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = existingUsers.find(user => user.username === username);
    if (userExists) {
      alert('Username already exists');
      return;
    }

    const newUser = { username, email, password, role };
    localStorage.setItem('users', JSON.stringify([...existingUsers, newUser]));
    alert('Registration successful! Please log in.');
    setIsRegister(false);
    setUsername('');
    setEmail('');
    setPassword('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
    const foundUser = existingUsers.find(user => user.username === username && user.password === password);

    if (!foundUser) {
      alert('Invalid username or password');
      return;
    }

    setUser(foundUser);
    localStorage.setItem('loggedInUser', JSON.stringify(foundUser));
    navigate('/home');
  };

  return (
    <div className="landing-container">
      <div className="form-card">
        <h2>{isRegister ? 'Register' : 'Login'} to Online Exam System</h2>
        <form onSubmit={isRegister ? handleRegister : handleLogin}>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />

          {isRegister && (
            <>
              <label>Email:</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />

              <label>Role:</label>
              <select value={role} onChange={e => setRole(e.target.value)}>
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
            </>
          )}

          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>

        <p className="switch">
          {isRegister ? 'Already have an account?' : 'New here?'}{' '}
          <button type="button" onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </div>

    </div>
  );
}

export default Landing;
