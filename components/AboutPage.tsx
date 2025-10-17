import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 pb-16 min-h-screen flex items-center">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center bg-gray-900/50 border border-gray-800 rounded-lg p-10 backdrop-blur-sm">
          <h1 className="text-4xl font-bold font-space-mono text-white mb-6">
            About This Project
          </h1>
          <p className="text-gray-300 mb-6 leading-relaxed">
            The AI Swarm Visualizer is a community-made simulation that shows how Gensyn’s distributed compute network feels.
          </p>
          <p className="text-gray-400 mb-8">
            No real training or GPU power is used — it’s purely visual. Everything runs locally in your browser.
          </p>
          <div className="border-t border-gray-700 pt-6">
             <p className="text-gray-500">Built by the Gensyn community 🌍</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;