import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/mainProducts";
import Contact from "./pages/Contact";
import CustomCursor from "./components/CustomCursor"; // ✅ Import Cursor Component
import HeroAnimation from "./components/HeroAnimation";

import ProductSlider from "./components/ProductSlider";

function App() {
  return (
    <Router>
      <CustomCursor /> {/* ✅ Add Cursor Animation */}
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/about" element={<About />} />
        <Route path="/ProductSlider" element={<ProductSlider />} />
        <Route path="/HeroAnimation" element={<HeroAnimation />} />
        
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
