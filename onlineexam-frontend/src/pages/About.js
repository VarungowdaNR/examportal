import React from 'react';

function About() {
  const sectionStyle = {
    maxWidth: '800px',
    margin: '20px auto',
    padding: '25px',
    borderRadius: '12px',
    backgroundColor: '#f8f5f2', // ivory pastel
    boxShadow: '0 0 10px rgba(64, 64, 64, 0.1)',
    color: '#4c3b3b',
    fontFamily: "'Segoe UI', sans-serif",
  };

  const headingStyle = {
    color: '#4c3b3b',
    marginBottom: '15px',
  };

  const listStyle = {
    paddingLeft: '20px',
    lineHeight: '1.8',
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={sectionStyle}>
        <h2 style={headingStyle}>About Us</h2>
        <p>
          Welcome to the <strong>Online Exam System</strong>. This platform is designed to simplify the entire examination
          process by offering a digital space to create, manage, and attend exams online. We support different types of
          questions like MCQs, True/False, and Short Answer.
        </p>
      </div>

      <div style={{ ...sectionStyle, backgroundColor: '#f4f1ed' }}> {/* pastel beige */}
        <h3 style={headingStyle}>Our Mission</h3>
        <p>
          Our goal is to offer an intuitive, reliable, and inclusive online examination system that empowers institutions
          and enhances student learning outcomes through flexible assessments.
        </p>
      </div>

      <div style={{ ...sectionStyle, backgroundColor: '#efe7e0' }}> {/* warm pastel pink-beige */}
        <h3 style={headingStyle}>Contact Information</h3>
        <ul style={listStyle}>
          <li>Email: support@onlineexamsystem.com</li>
          <li>Phone: +91-9876543210</li>
          <li>Address: PES College Campus, Mandya, Karnataka, India</li>
        </ul>
      </div>

      <div style={{ ...sectionStyle, backgroundColor: '#e9e3dd' }}> {/* very soft taupe/grey */}
        <h3 style={headingStyle}>Help Tips</h3>
        <ul style={listStyle}>
          <li>Create exams using the “Create Exams” section.</li>
          <li>Search any exam by its title in “Search Exams”.</li>
          <li>Use “View Exams” to manage or attempt exams.</li>
          <li>Get started with the Home page if you're new!</li>
          <li>Reach out to support if you need any help.</li>
        </ul>
      </div>
    </div>
  );
}

export default About;
