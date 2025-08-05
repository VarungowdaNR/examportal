import React from 'react';
import './Home.css';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


function Home({ user }) {
    const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
};

  return (
    <div className="home-wrapper">
      <div className="home-intro">
        <h2>Welcome to the <span>Online Exam System</span></h2>
         <p>Logged in as: <strong>{user?.role}</strong></p>
        <p>Empowering you to create, manage, and ace exams with confidence — simple and seamless.</p>
        <div className="about-oes">
          <p>
            An Online Exam System is a web-based application designed to simplify the examination process for educators and learners. It allows examiners to create, schedule, and evaluate assessments seamlessly, reducing manual work and administrative overhead. Participants can take exams from any location, improving accessibility and flexibility while maintaining exam integrity through secure login and time-tracking mechanisms.
          </p>
          <p>
            Our system supports multiple question formats such as MCQs and Ture/False types. It provides instant result calculation, detailed reports, and smooth navigation for both students and administrators. Whether it's a school test, competitive exam, or corporate evaluation, the Online Exam System streamlines the process with a user-friendly and efficient interface.
          </p>
          
        </div>
      </div>
 {/* Carousel Section */}
      <div className="carousel-container">
        <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Get your motivation here..!</h3>
        <Slider {...sliderSettings}>
          <div>
            <img src="https://i.pinimg.com/originals/56/01/29/560129270be8797ddd16413576b70b67.jpg" alt="Exam 1" />
          </div>
          <div>
            <img src="https://i.pinimg.com/originals/de/38/2b/de382b37c8bdeafe0b317434f446b7c2.jpg" alt="Exam 2" />
          </div>
          <div>
            <img src="https://tse2.mm.bing.net/th/id/OIP.vSoOm4bXZJM8-hvgMD6F8wHaLG?w=545&h=817&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Exam 3" />
          </div>
          <div>
            <img src="https://nancyspref.com/wp-content/uploads/2020/08/actually1-791x1024.jpg" alt="Exam 4" />
          </div>
        </Slider>
      </div>
      <h3 style={{ textAlign: 'center', marginBottom: '40px' }}>Explore features..!</h3>
      <div className="service-container">
        <div className="service-box pastel-blue">
          <h3>Create Exams</h3>
          <p>Design and customize your exams effortlessly with a variety of question types, including multiple choice, true/false, and short answers. Set precise time limits to keep your exams fair and efficient. Our intuitive interface lets you organize questions, assign marks, and preview the exam before publishing, ensuring a smooth experience for both educators and students.</p>
        </div>

        <div className="service-box pastel-green">
          <h3>Search Exams</h3>
          <p>Easily locate any exam by searching with the exam title or unique exam ID. Our powerful search tool helps you find the right exam in seconds, whether you’re a student looking to prepare or a teacher managing multiple tests. Save time and stay organized with quick access to all your exams.</p>
        </div>

        <div className="service-box pastel-peach">
          <h3>View Exams</h3>
          <p>Browse through all available exams with details like exam name, duration, and total marks. Easily find the exams you’re interested in.</p>
        </div>

       <div className="service-box pastel-peach">
          <h3>Take Exams</h3>
          <p>Start your exam, answer questions at your own pace, and submit before time runs out to get your results promptly.</p>
        </div>

        <div className="service-box pastel-peach">
          <h3>View Results</h3>
          <p>Easily track and review your exam performances with detailed scores and timestamps. Teachers can monitor all students’ results to assess progress , while students get instant access to their own history for continuous improvement.</p>
        </div>

         <div className="service-box pastel-peach">
          <h3>Manage Exams</h3>
          <p>Take full control of your exam system with tools to:</p>
           <ul>
    <li>Delete Exams: Remove outdated or incorrect exams permanently.</li>
    <li>Reset Results: Clear all exam attempt records to allow fresh starts.</li>
    <li>Reset Users: Manage user accounts by resetting or clearing user data when needed.</li>
  </ul>
  <p>Keep your platform clean, organized, and ready for new assessments.</p>
        </div>

        <div className="service-box pastel-peach">
          <h3>About us</h3>
          <p>We are dedicated to revolutionizing education by providing a smart, secure, and user-friendly online exam platform. Whether you’re a student or a teacher, our system makes creating, managing, and taking exams seamless and efficient. Built with modern technology, we prioritize simplicity, reliability, and fairness to empower learners and educators worldwide.</p>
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
            We are committed to revolutionizing the way exams are conducted by offering a secure,
            efficient, and user-friendly online platform.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
