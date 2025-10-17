
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './components/LandingPage';
import VisualizerPage from './components/VisualizerPage';
import LearnPage from './components/LearnPage';
import AboutPage from './components/AboutPage';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);

  const navigate = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <LandingPage onNavigate={navigate} />;
      case Page.Visualizer:
        return <VisualizerPage onNavigate={navigate} />;
      case Page.Learn:
        return <LearnPage />;
      case Page.About:
        return <AboutPage />;
      default:
        return <LandingPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="bg-[#0a0f0d] min-h-screen text-gray-200 flex flex-col">
      <Header onNavigate={navigate} currentPage={currentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
