import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import DatasetExplorer from './components/DatasetExplorer';
import LCADashboard from './components/LCADashboard';
import PolicyInsights from './components/PolicyInsights';
import About from './components/About';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dataset" element={<DatasetExplorer />} />
            <Route path="/dashboard" element={<LCADashboard />} />
            <Route path="/policy" element={<PolicyInsights />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>&copy; 2024 LCA Sustainability Tool. All Rights Reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
