import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa"; // Import Icons
import "./Footer.css"; // Import CSS
import "../pages/Contact.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section - Logo & Name */}
       
        <div className="contact-details">
          <h2 className="head">Contact Us</h2>
          <p className="icon"> Phone: +91 84214 61037 <br/>+91 84839 54078</p>
          <p className="icon" > Email: sneha.athod@gmail.com</p>
     
        </div>
   
        {/* Middle Section - Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Right Section - Account & Social Media */}
        <div className="footer-social">
          <h3>My Account</h3>
       
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook className="social-icon" />
            </a>
            <a href="https://www.instagram.com/happy_her_981/" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="social-icon" />
            </a>
           
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© 2025 Happy Her Bags. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
