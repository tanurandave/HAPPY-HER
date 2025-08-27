import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../images/nlogo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Left Section - Logo */}
      <div className="logo-section">
        <img src={logo} alt="Logo" className="logo" />
      </div>

      {/* Hamburger Menu (for mobile) */}
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Middle Section - Navigation Links */}
      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li><Link to="/" onClick={() => setIsOpen(false)}>HOME</Link></li>
        <li><Link to="/about" onClick={() => setIsOpen(false)}>ABOUT</Link></li>
        <li><Link to="/products" onClick={() => setIsOpen(false)}>PRODUCTS</Link></li>
        <li><Link to="/contact" onClick={() => setIsOpen(false)}>CONTACT</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
