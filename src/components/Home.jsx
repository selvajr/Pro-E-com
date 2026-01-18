import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to E-Shop</h1>
        <p>Discover amazing products at great prices</p>
        <button className="cta-btn">Shop Now</button>
      </section>
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {/* Placeholder for products */}
          <div className="product-card">
            <img src="https://via.placeholder.com/200" alt="Product" />
            <h3>Product 1</h3>
            <p>$29.99</p>
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/200" alt="Product" />
            <h3>Product 2</h3>
            <p>$39.99</p>
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/200" alt="Product" />
            <h3>Product 3</h3>
            <p>$19.99</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;