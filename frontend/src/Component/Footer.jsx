import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-left">
          <img src="" alt="Exam.net Logo" className="footer-logo" />
          <p>Teacher Sign In</p>
          <p>Student Exam Key</p>
          <p className="footer-contact-title">Want to get in touch?</p>
          <a href="#">Support Site</a>
          <a href="mailto:info@exam.net">info@exam.net</a>
          <div className="footer-badges">
            <img src="" alt="Capterra" />
            <img src="" alt="GetApp" />
          </div>
        </div>

        <div className="footer-columns">
          <div>
            <h4>How it works</h4>
            <ul>
              <li>Product overview</li>
              <li>Tools</li>
              <li>Technology</li>
              <li>LMS Integrations</li>
              <li>Cheating</li>
              <li>Pricing</li>
            </ul>
          </div>
          <div>
            <h4>Customers</h4>
            <ul>
              <li>Case Studies</li>
              <li>Testimonials</li>
            </ul>
          </div>
          <div>
            <h4>Who we serve</h4>
            <ul>
              <li>Schools</li>
              <li>Higher education</li>
              <li>Companies & Organizations</li>
              <li>Regions</li>
            </ul>
          </div>
          <div>
            <h4>Resources</h4>
            <ul>
              <li>Support</li>
              <li>Privacy Center</li>
              <li>About</li>
              <li>Blog</li>
              <li>Training Videos</li>
              <li>Service Status</li>
              <li>Install high security mode</li>
            </ul>
            <div className="linkedin-icon">in</div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="language-selector">
          <span className="active-lang">EN</span>
          <span>NN</span>
          <span>NB</span>
          <span>NL</span>
          <span>FR</span>
          <span>DE</span>
          <span>IT</span>
          <span>PT</span>
          <span>ES</span>
          <span>SV</span>
        </div>
        <p style={{marginRight:"800px"}}>Copyright © 2025 – Exam.net</p>
      </div>
    </footer>
  );
}

export default Footer;
