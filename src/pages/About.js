import React from "react";
import "./About.css";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function About() {
  return (
    <>

      <div className="about-container">
        <h1>Our Story – Passion Meets Innovation</h1>
        <p>
          At <strong>Happy Her Bags</strong>, we believe that every woman deserves a bag that is as stylish, elegant, 
          and functional as she is. Our collection is designed to complement your personality while offering 
          the perfect blend of fashion and practicality.
        </p>

        <h2>🌟 Crafted for Elegance & Durability</h2>
        <p>
          Each bag in our collection is meticulously crafted with high-quality materials, ensuring durability and 
          timeless appeal. Whether you need a chic handbag for a night out, a spacious tote for work, or a trendy 
          backpack for everyday adventures, we have something for every occasion.
        </p>

        <h2>🎨 Designed for Every Woman</h2>
        <p>
          Our designs are inspired by modern trends, yet they retain a classic charm. We take pride in offering a 
          wide range of styles, colors, and textures to suit diverse tastes. At Happy Her Bags, fashion meets 
          functionality in the most seamless way.
        </p>

        <h2>💖 Our Promise</h2>
        <ul>
          <li><strong>Premium Quality</strong> – Made from the finest materials with attention to detail.</li>
          <li><strong>Timeless Style</strong> – Elegant designs that never go out of fashion.</li>
          <li><strong>Affordable Luxury</strong> – Beautiful bags that won’t break the bank.</li>
        </ul>

        <h2>✨ Carry Happiness, Carry Confidence!</h2>
        <p>
          A bag is more than just an accessory—it’s a reflection of your style and confidence. At Happy Her Bags, 
          we aim to empower women with designs that make them feel special every day.
        </p>
        <p>Explore our collection and find your perfect bag today! 👜💫</p>
      </div>

      <Footer />
    </>
  );
}

export default About;
