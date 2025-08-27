import React, { useEffect, useState } from "react";
import SliderComponent from "../components/SliderComponent";
import Offers from "../components/Offers";
import Products from "../components/Products";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import "./Home.css";
import collageImage from "../images/homeimg2.jpg"; // Import collage image

function Home() {
  const [isVisible, setIsVisible] = useState(false);

  // Show content after page loads
  useEffect(() => {
    setTimeout(() => {
      setIsVisible(true);
    }, 200);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          {/* Left Side - Text Content */}
          <div className={`hero-content fade-in ${isVisible ? "visible" : ""}`}>
            <h1>
              Shop for a Cause: <i>Creativity with a Purpose</i>
            </h1>
            <p>Discover unique, handcrafted bags made with love and purpose.</p>
            <a href="/products" className="shop-now-btn">
              SHOP NOW
            </a>
          </div>

          {/* Right Side - Collage Image */}
          <div className="hero-image">
            <img
              src={collageImage}
              alt="Collage of Handcrafted Bags"
              className={`fade-in ${isVisible ? "visible" : ""}`}
            />
          </div>
        </div>
      </section>

      {/* Slider Section */}
      <SliderComponent />

      {/* Offers Section */}
      <Offers />

      {/* Products Section */}
      <Products />

      {/* Contact Section */}
      <ContactForm />

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

export default Home;
