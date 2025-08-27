import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../styles/Slider.css"; // Link to your custom CSS

const ProductSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div className="product-box">
          <img src="/assets/bag1.jpg" alt="Handcrafted Bag 1" />
          <h3>Elegant Tote Bag</h3>
        </div>
        <div className="product-box">
          <img src="/assets/bag2.jpg" alt="Handcrafted Bag 2" />
          <h3>Handwoven Shoulder Bag</h3>
        </div>
        <div className="product-box">
          <img src="/assets/bag3.jpg" alt="Handcrafted Bag 3" />
          <h3>Eco-Friendly Jute Bag</h3>
        </div>
        <div className="product-box">
          <img src="/assets/bag4.jpg" alt="Handcrafted Bag 4" />
          <h3>Artistic Boho Bag</h3>
        </div>
      </Slider>
    </div>
  );
};

export default ProductSlider;
