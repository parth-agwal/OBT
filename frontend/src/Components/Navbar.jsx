import React from 'react'
import './Navbar.css';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src="/img/logo.png" alt="Logo" className="logo" />
        <span className="brand-name">exam.net</span>
      </div>

      <div className="navbar-center">
       <Link to="/">Home</Link>
        <Link to="/aboutus">About Us</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/features">Features</Link>
        <Link to="/student">Student</Link>
      </div>

      <div className="navbar-right">
        <div className="exam-key">
          <input type="text" placeholder="Student Exam Key" />
          <button className="arrow-btn">→</button>
        </div>
        <Link to="/login"><button className="signup-btn">Log In</button></Link>
        <a href="#" className="teacher-link">Teacher Sign In</a>
      </div>
    </nav>
   
  )
}

export default Navbar