import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DatasetExplorerPage from './pages/DatasetExplorerPage';
import LCADashboardPage from './pages/LCADashboardPage';
import PolicyInsightsPage from './pages/PolicyInsightsPage';
import AboutPage from './pages/AboutPage';

function App() {
  const [activePage, setActivePage] = useState('Home');

  const renderPage = () => {
    switch (activePage) {
      case 'Home':
        return <HomePage setActivePage={setActivePage} />;
      case 'Dataset':
        return <DatasetExplorerPage />;
      case 'LCA Dashboard':
        return <LCADashboardPage />;
      case 'Policy Insights':
        return <PolicyInsightsPage />;
      case 'About':
        return <AboutPage />;
      default:
        return <HomePage setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
