import React, { useState } from "react";
import "./mainProducts.css"; 
import Footer from "../components/Footer";

// Import product images from assets
import bag1 from "../assets/bag1.png";
import bag2 from "../assets/bag5.png";
import bag3 from "../assets/p5.png";
import bag4 from "../assets/bag4.png";
import Parse1 from "../assets/p1.png";
import Parse2 from "../assets/p2.png";
import Parse3 from "../assets/p3.png";
import bag5 from "../assets/p4.png";

// Import video thumbnails from 'assets' folder
import videoThumb1 from "../assets/v1.png";
import videoThumb2 from "../assets/video-thumb2.png";
import videoThumb3 from "../assets/video-thumb3.png";
import videoThumb4 from "../assets/video-thumb4.png";
import videoThumb5 from "../assets/video-thumb5.png";
import videoThumb6 from "../assets/video-thumb6.png";
import videoThumb7 from "../assets/video-thumb7.png";
import videoThumb8 from "../assets/v8.png";

// Product Data
const productsData = [
  { id: 1, name: "Leather Handbag", category: "Bags", price: "$49.99", image: "/assets/bag1.png" },
  { id: 2, name: "Stylish Backpack", category: "Bags", price: "$39.99", image: "/assets/bag5.png" },
  { id: 3, name: "Office Laptop Bag", category: "Bags", price: "$59.99", image: "/assets/p5.png" },
  { id: 4, name: "Running Shoes", category: "Parse", price: "$100", image: "/assets/p2.png" },
  { id: 5, name: "Stylish Backpack", category: "Parse", price: "$130", image: "/assets/p2.png" },
  { id: 6, name: "Denim bags", category: "Parse", price: "$200", image: "/assets/p3.png" },
  { id: 7, name: "Stylish Backpack", category: "Bags", price: "$250", image: "/assets/bag4.png" },
  { id: 8, name: "Luxury Handbag", category: "Bags", price: "$299", image: "/assets/p4.png" },
];

// Video Data (Stored in `public/assets/`)
const videosData = [
  { id: 1, title: "Shoetopia Black Women's  Heels", src: `${process.env.PUBLIC_URL}/assets/video1.mp4`, thumbnail: videoThumb1 },
  { id: 2, title: "Shoe Styling Tips", src: `${process.env.PUBLIC_URL}/assets/video2.mp4`, thumbnail: videoThumb2 },
  { id: 3, title: "Winter Wear Trends", src: `${process.env.PUBLIC_URL}/assets/video3.mp4`, thumbnail: videoThumb3 },
  { id: 4, title: "Casual Outfit Ideas", src: `${process.env.PUBLIC_URL}/assets/video4.mp4`, thumbnail: videoThumb4 },
  { id: 5, title: "Luxury Bags Review", src: `${process.env.PUBLIC_URL}/assets/video5.mp4`, thumbnail: videoThumb5 },
  { id: 6, title: "Shoe Styling Tips", src: `${process.env.PUBLIC_URL}/assets/video6.mp4`, thumbnail: videoThumb6 },
  { id: 7, title: "Winter Wear Trends", src: `${process.env.PUBLIC_URL}/assets/video7.mp4`, thumbnail: videoThumb7 },
  { id: 8, title: "Shoetopia Gold Women's Slip", src: `${process.env.PUBLIC_URL}/assets/video8.mp4`, thumbnail: videoThumb8 },
];

const MainProducts = () => {
  const [category, setCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState(null); 

  // WhatsApp number with country code
const phoneNumber = "918483954078"; // Remove spaces

const handleBuyNow = (product) => {
  const imageUrl = `${window.location.origin}${product.image}`; // Correct URL

  const message = `Hello! I'm interested in buying this product:\n\n👜 ${product.name}\n💵 Price: ${product.price}\n📷 Image: ${imageUrl}`;
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
};


  const filteredProducts =
    category === "All" ? productsData : productsData.filter((product) => product.category === category);

  return (
    <div className="all-product">
      <div className="products-container">
        {/* Filter Section */}
        <div className="filter-section">
          <button onClick={() => setCategory("All")}>All</button>
          <button onClick={() => setCategory("Bags")}>Bags</button>
          <button onClick={() => setCategory("Parse")}>Parse</button>
        </div>

        {/* Product List */}
        <div className="product-list">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              <button className="buy-btn" onClick={() => handleBuyNow(product)}>
                Buy Now
              </button>
            </div>
          ))}
        </div>

        {/* Video Section */}
        <div className="video-section">
          <h2>Watch Our Product Videos</h2>
          <div className="video-list">
            {videosData.map((video) => (
              <div key={video.id} className="video-card">
                <img
                  src={video.thumbnail} 
                  alt={video.title}
                  className="video-thumbnail"
                  onClick={() => setSelectedVideo(video.src)}
                />
                <h3>{video.title}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Video Modal */}
        {selectedVideo && (
          <div className="video-modal" onClick={() => setSelectedVideo(null)}>
            <div className="video-popup">
              <button className="close-btn" onClick={() => setSelectedVideo(null)}>✖</button>
              <video controls autoPlay>
                <source src={selectedVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default MainProducts;
