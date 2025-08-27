import React, { useState } from "react";
import "./Contact.css";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import "../components/ContactForm.css";
import emailjs from "emailjs-com";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Correct EmailJS Configuration
    const serviceID = "service_1exu8vx"; // 🔥 Your EmailJS Service ID
    const templateID = "template_xt1q55l"; // 🔥 Your EmailJS Template ID
    const publicKey = "K5EPThDbiM-c-PNdO"; // 🔥 Your EmailJS Public Key

    emailjs
      .sendForm(serviceID, templateID, e.target, publicKey)
      .then(
        (result) => {
          console.log("✅ Message Sent Successfully!", result.text);
          alert("✅ Message sent successfully! We will get back to you soon.");
          // Clear form after submission
          setFormData({ name: "", email: "", message: "" });
          e.target.reset(); // Clear input fields
        },
        (error) => {
          console.error("❌ Error Sending Message:", error.text || error);
          alert(`❌ Failed to send the message. Error: ${error.text || error}`);
        }
      );
  };

  return (
    <div className="all-contact">
      <div className="contact-section">
        <div className="contact-info">
          <h2>Contact Us</h2>
          <p>
           This is our happy her collection you can explore.
          </p>

          <div className="info-item">
            <FaMapMarkerAlt className="icon" />
            <p>
             </p>
          </div>

          <div className="info-item">
            <FaPhone className="icon" />
            <p>
              <strong>Phone</strong>
              <br />
              +91 84214 61037
              <br/>
              +91 84839 54078
            </p>
          </div>

          <div className="info-item">
            <FaEnvelope className="icon" />
            <p>
              <strong>Email</strong>
              <br />
              sneha.athod@gmail.com
            </p>
          </div>
        </div>

        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <h3>Send Message</h3>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Type your Message..."
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button type="submit" className="send-btn">
              Send
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
