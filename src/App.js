// File: src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Import Router and Routes
import "./App.css";
import Header from "./component/Header/Header";
import Footer from "./component/Footer/Footer";
import About from "./component/About/About"; // Import About Component
import Contact from "./component/Contact/ContactUs"; // Import Contact Component
import tableImage from "./assets/products/6-eater-dinning-table.jpeg";
import babyStroller from "./assets/products/baby-seater.jpeg";
import pujaUnit from "./assets/products/puja-unit.jpeg";
import tableImg from "./assets/products/table-1.jpeg";

// Sample product data (for Home page)
const products = [
  {
    id: 1,
    name: "6 seater dining table available for sale",
    price: 6000,
    description: "6 seater dining table with 6 chairs.",
    old: "5 Years ",
    originalprice: "21000/-",
    image: tableImage,
  },
  {
    id: 2,
    name: "baby Stroller",
    price: 700,
    old: "1 Year ",
    originalprice: "3000/-",
    description: "Good Condition baby stroller for sale",
    image: babyStroller,
  },
  {
    id: 3,
    name: "Puja unit for sale",
    price: 5000,
    old: "2 Years ",
    originalprice: "12000/-",
    description:
      "Puja unit with 4 bell in good condition for sale 2 self, total height 110cmx width 76 cm x depth 34cm",
    image: pujaUnit,
  },
  {
    id: 4,
    name: "Coffee Table",
    price: 4500,
    old: "2 Years ",
    originalprice: "12000/-",
    description: "storage dimension 3.9 x 2",
    image: tableImg,
  },
];

// Product Card Component
function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
        aria-label={`Image of ${product.name}`}
      />
      <h3>{product.name}</h3>
      <p className="price">{product.price.toFixed(2)}</p>
      <p className="price">Old : {product.old}</p>
      <p className="price">Original Price: {product.originalprice}</p>

      <p>{product.description}</p>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      {" "}
      {/* Wrap everything inside Router */}
      <Header /> {/* Include the Header here */}
      <main>
        <Routes>
          <Route
            path="/"
            element={
              // Home route
              <div className="product-grid">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            }
          />
          <Route path="/about" element={<About />} /> {/* About route */}
          <Route path="/contact" element={<Contact />} /> {/* Contact route */}
        </Routes>
      </main>
      <Footer /> {/* Include Footer globally */}
    </Router>
  );
}
