import React, { useState } from "react";
import "./ContactForm.css";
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

    // Send form data using emailjs
    emailjs
     .sendForm(
        "service_1exu8vx", // Your EmailJS Service ID//service_4tvs20r
        "template_xt1q55l", // Your EmailJS Template ID
        e.target,
        "K5EPThDbiM-c-PNdO" // Your EmailJS Public Key
      )
      .then(
        (result) => {
          console.log("✅ Message Sent Successfully!", result.text);
          alert("✅ Message sent successfully! We will get back to you soon.");
          // Clear form after submission
          setFormData({ name: "", email: "", message: "" });
          e.target.reset(); // Clear file input if any
        },
        (error) => {
          console.error("❌ Error Sending Message:", error.text || error);
          alert(`❌ Failed to send the message. Error: ${error.text || error}`);
        }
      );
  };

  return (
    <div className="contact-section">
      <div className="contact-info">
        <h2>Contact Us</h2>
        <p>
         This is our happy her collection you can explore.


        </p>

        <div className="info-item">
          <i className="fas fa-map-marker-alt"></i>
          <p>
           
          </p>
        </div>

        <div className="info-item">
          <i className="fas fa-phone-alt"></i>
          <p>
            <strong>Phone</strong>
            <br />
            +91 84214 61037
            <br/>+91 84839 54078
          </p>
        </div>

        <div className="info-item">
          <i className="fas fa-envelope"></i>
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
  );
};

export default Contact;
