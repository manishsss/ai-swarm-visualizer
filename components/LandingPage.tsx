import React from 'react';
import { Page } from '../types';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-space-mono font-bold text-white mb-4">
            <span className="text-[#00FFC6] glow">🧬</span> AI Swarm Visualizer
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
            See how Gensyn turns thousands of small compute nodes into one powerful decentralized AI training network.
          </p>
          <div>
            <button onClick={() => onNavigate(Page.Visualizer)} className="btn-primary font-space-mono">
              Start Visualization
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;