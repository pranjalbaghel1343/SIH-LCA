import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container card">
      <h2>About This Tool</h2>
      <p>
        This Life Cycle Assessment (LCA) tool is a Minimum Viable Product (MVP) designed to provide accessible environmental impact data for common materials like Steel, Aluminum, and Copper. It serves as a demonstration of how data science, machine learning, and web development can be combined to create powerful tools for sustainability analysis.
      </p>
      
      <h3>Purpose</h3>
      <p>
        Our goal is to empower designers, engineers, policymakers, and students to make more informed decisions by quickly evaluating the environmental trade-offs associated with different material choices and manufacturing routes. The tool provides a "cradle-to-gate" analysis, focusing on the impacts from resource extraction up to the point where a material is ready to leave the factory.
      </p>

      <h3>Technology Stack</h3>
      <ul className="tech-stack-list">
        <li><strong>Frontend:</strong> React.js, Vite, Chart.js, React Router</li>
        <li><strong>Styling:</strong> Plain CSS with a modern, clean aesthetic</li>
        <li><strong>Backend (simulated):</strong> FastAPI/Flask (Python)</li>
        <li><strong>Machine Learning (simulated):</strong> Scikit-learn, Pandas for predicting missing data points</li>
        <li><strong>Database (simulated):</strong> SQLite/Firebase</li>
      </ul>

      <h3>Methodology</h3>
      <p>
        The calculations and data are based on established LCA principles, adhering to the framework of ISO 14040 and 14044. Where data is missing (e.g., net scrap content), we employ a machine learning regression model to predict the values based on other features, ensuring a more complete dataset for analysis.
      </p>
    </div>
  );
};

export default About;
