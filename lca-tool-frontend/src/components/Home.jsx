import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      <header className="hero-section">
        <h1>Welcome to the Life Cycle Assessment (LCA) Tool</h1>
        <p>Evaluate the environmental impact of materials with data-driven insights.</p>
        <Link to="/dashboard" className="cta-button">Get Started</Link>
      </header>
      <section className="features-section">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Interactive Dashboard</h3>
            <p>Select materials and manufacturing routes to instantly see impact metrics.</p>
          </div>
          <div className="feature-card">
            <h3>Comprehensive Dataset</h3>
            <p>Explore a rich dataset of materials and their environmental properties.</p>
          </div>
          <div className="feature-card">
            <h3>AI-Powered Insights</h3>
            <p>Get intelligent policy suggestions based on your selections.</p>
          </div>
           <div className="feature-card">
            <h3>Cradle-to-Gate Analysis</h3>
            <p>Understand the full impact from resource extraction to finished product.</p>
          </div>
        </div>
      </section>
       <section className="about-lca-section">
        <h2>What is Life Cycle Assessment?</h2>
        <p>
          Life Cycle Assessment (LCA) is a standardized, scientific method for assessing the environmental impacts associated with all the stages of a product's life, from raw material extraction through materials processing, manufacture, distribution, use, repair and maintenance, and disposal or recycling. Our tool focuses on a "cradle-to-gate" analysis, which covers the impacts from the raw material extraction (cradle) to the factory gate.
        </p>
         <p>This approach helps businesses and policymakers make informed decisions to reduce a product's environmental footprint, in alignment with standards like ISO 14040 and ISO 14044.</p>
      </section>
    </div>
  );
};

export default Home;
