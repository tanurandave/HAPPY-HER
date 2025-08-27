import React from "react";
import "./Products.css";

// Sample Product Data
const products = [
  { id: 1, name: "Leather Handbag", price: "$49.99", image: "bag2.png" },
  { id: 2, name: "Stylish Backpack", price: "$39.99", image: "bag3.png" },
  { id: 3, name: "Office Laptop Bag", price: "$59.99", image: "bag4.png" },
  { id: 4, name: "Casual Sling Bag", price: "$29.99", image: "bag2.png" },
  { id: 5, name: "Stylish Backpack", price: "$39.99", image: "bag3.png" },
  { id: 6, name: "Office Laptop Bag", price: "$59.99", image: "bag4.png" },
  { id: 7, name: "Office Laptop Bag", price: "$59.99", image: "bag4.png" },
  { id: 8, name: "Office Laptop Bag", price: "$59.99", image: "bag2.png" },
];

function Products() {
  // ✅ Use full WhatsApp number with country code (Example: India +91)
  const phoneNumber = "+91 84839 54078";

  const handleBuyNow = (product) => {
    // ✅ Public folder image path
    const imageUrl = window.location.origin + `/images/${product.image}`;

    // ✅ WhatsApp message
    const message = `Hello! I'm interested in buying this product:\n\n👜 *${product.name}*\n💵 Price: ${product.price}\n📷 Image: ${imageUrl}`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <div className="products-section">
      <h2>👜Trending Now – Don’t Miss Out! 👜</h2>
      <div className="products-container">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            {/* ✅ Use public image path */}
            <img src={`/images/${product.image}`} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">{product.price}</p>
            <button className="buy-btn" onClick={() => handleBuyNow(product)}>
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
