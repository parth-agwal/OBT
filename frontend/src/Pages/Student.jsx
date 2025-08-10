import React from 'react';
import { Link } from "react-router-dom";
import "./Student.css"; // import our CSS

function Student() {
  return (
    <div className="student-layout">
      
      {/* Sidebar */}
      <div className="sidebar">
        <ul>
          <li>
            <Link to="/student/dashboard">Dashboard</Link>
          </li>
          <li>
            <Link to="/student/exams">My Exams</Link>
          </li>
          <li>
            <Link to="/student/results">Results</Link>
          </li>
          <li>
            <Link to="/student/profile" className="active">Profile</Link>
          </li>
          <li className="logout">
            <button>Logout</button>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="header">
          <h2>Student_name</h2>
          <button className="edit-btn">Edit Profile</button>
        </div>

        <div className="profile">
          <div className="avatar">AB</div>
          <div className="details">
            <p><strong>Email:</strong> student.email</p>
            <p><strong>Role:</strong> student.role</p>
            <p><strong>DOB:</strong> student.dob</p>
            <p><strong>Phone no:</strong> student_phone</p>
            <p><strong>University:</strong> student.university</p>
            <p><strong>Course:</strong> student.course</p>
            <p><strong>Semester:</strong> student.semester</p>
            <p><strong>Member Since:</strong> student.memberSince</p>
          </div>
        </div>

        <Link to="/dashboard" className="back-btn">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default Student;
