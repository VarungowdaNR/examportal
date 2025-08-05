import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Dashboard() {
  const navigate = useNavigate();

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-intro">
        <h2 className="welcome-title">Welcome to the <span>Online Exam System</span></h2>
        <p className="welcome-tagline">Empowering you to create, manage, and ace exams with confidence — simple and seamless.</p>
        <div className="about-oes">
          <p>
            An Online Exam System is a web-based application designed to simplify the examination process for educators and learners. It allows examiners to create, schedule, and evaluate assessments seamlessly, reducing manual work and administrative overhead.
          </p>
          <p>
            Our system supports multiple question formats such as MCQs and True/False types. It provides instant result calculation, detailed reports, and smooth navigation for both students and administrators.
          </p>
          
        </div>
        <p className="signin-message">
    To get started, please <strong>Sign In</strong> if you already have an account, or <strong>Sign Up</strong> to create a new account for a seamless exam experience.
  </p>
        <button className="signin-btn" onClick={() => navigate('/landing')}>
          Sign In / Sign Up
        </button>
      </div>

      {/* Carousel Section */}
      <div className="carousel-container">
        <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Get your motivation here..!</h3>
        <Slider {...sliderSettings}>
          <div>
            <img src="https://ih1.redbubble.net/image.4605454123.5028/bg,f8f8f8-flat,750x,075,f-pad,750x1000,f8f8f8.jpg" alt="Exam 1" />
          </div>
          <div>
            <img src="https://tse3.mm.bing.net/th/id/OIP.DufhiukuapxKQqFiz_i-RgHaHa?cb=thvnext&w=691&h=691&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Exam 2" />
          </div>
          <div>
            <img src="https://wallpaperaccess.com/thumb/4199021.png" alt="Exam 3" />
          </div>
          <div>
            <img src="https://tse2.mm.bing.net/th/id/OIP.TD0qdmo7ajl0YAjauUuJKwHaKX?cb=thvnext&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Exam 4" />
          </div>
          <div>
            <img src="https://tse3.mm.bing.net/th/id/OIP.iJuFLoOUZBQmQ2VwpdV0XQAAAA?cb=thvnext&w=300&h=396&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Exam 5" />
          </div>
        </Slider>
      </div>

      <h3 style={{ textAlign: 'center', marginBottom: '40px' }}>Explore features..!</h3>

      <div className="service-container">
        <div className="service-box pastel-blue">
          <h3>Create Exams</h3>
          <p>Design and customize your exams effortlessly with a variety of question types. Set time limits, assign marks, and preview before publishing.</p>
        </div>

        <div className="service-box pastel-green">
          <h3>Search Exams</h3>
          <p>Search exams by title or ID. A quick, efficient way to access what you need instantly.</p>
        </div>

        <div className="service-box pastel-peach">
          <h3>View Exams</h3>
          <p>Browse all available exams with key details like duration, marks, and more.</p>
        </div>

        <div className="service-box pastel-peach">
          <h3>Take Exams</h3>
          <p>Attempt exams online with timer, autosave, and instant submission features.</p>
        </div>

        <div className="service-box pastel-peach">
          <h3>View Results</h3>
          <p>Access your exam history and performance details in a clean, user-friendly format.</p>
        </div>

        <div className="service-box pastel-peach">
          <h3>Manage Exams</h3>
          <p>Delete exams, reset results, and manage users efficiently.</p>
        </div>

        <div className="service-box pastel-peach">
          <h3>About us</h3>
          <p>We are committed to modernizing assessments with simplicity, security, and fairness at the core.</p>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: support@onlineexam.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
        <div className="footer-section">
          <h4>About Us</h4>
          <p>
            We aim to streamline exam management with a secure and intelligent online platform tailored to students and teachers.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Dashboard;
