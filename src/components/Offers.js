import React from "react";
import "./Offers.css";

// Sample Offers Data
const offers = [
  { id: 1, title: "50% Off on All Bags", description: "Limited-time offer! Get the best deals on our premium bags.", image: "p2.png" },
  { id: 2, title: "Buy 1 Get 1 Free", description: "Exclusive deal on selected products. Hurry up!", image: "p5.png" },
  { id: 3, title: "Free Shipping", description: "Get free shipping on orders above $100.", image: "p4.png" },
  { id: 4, title: "50% Off on All Bags", description: "Limited-time offer! Get the best deals on our premium bags.", image: "p2.png" },
  { id: 5, title: "Buy 1 Get 1 Free", description: "Exclusive deal on selected products. Hurry up!", image: "p5.png" },
  { id: 6, title: "Free Shipping", description: "Get free shipping on orders above $100.", image: "p4.png" }
];

function Offers() {
  return (
    <div className="offers-section">
      <h2>🔥Unbeatable Deals, Limited Time Only!🔥</h2>
      <div className="offers-container">
        {offers.map((offer) => (
          <div className="offer-card" key={offer.id}>
            <img src={require(`../images/${offer.image}`)} alt={offer.title} />
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Offers;
