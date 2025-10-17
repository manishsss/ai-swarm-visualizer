import React from 'react';
import { Page } from '../types';

interface HeaderProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const GensynLogo: React.FC = () => (
  <svg width="32" height="32" viewBox="0 0 14 14" fill="#F8D7D7" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 hover:scale-110">
    <rect x="4" y="0" width="6" height="2" />
    <rect x="4" y="12" width="6" height="2" />
    <rect x="2" y="2" width="2" height="2" />
    <rect x="10" y="2" width="2" height="2" />
    <rect x="2" y="10" width="2" height="2" />
    <rect x="10" y="10" width="2" height="2" />
    <rect x="0" y="4" width="2" height="6" />
    <rect x="12" y="4" width="2" height="6" />
  </svg>
);

const NavLink: React.FC<{ page: Page; currentPage: Page; onNavigate: (page: Page) => void; children: React.ReactNode }> = ({ page, currentPage, onNavigate, children }) => {
    const isActive = currentPage === page;
    return (
        <button 
            onClick={() => onNavigate(page)} 
            className={`px-4 py-2 text-sm font-medium transition-colors duration-300 ${isActive ? 'text-[#00FFC6] glow' : 'text-gray-400 hover:text-white'}`}
        >
            {children}
        </button>
    );
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0f0d]/80 backdrop-blur-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center border-b border-gray-800">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate(Page.Home)}>
          <GensynLogo />
          <span className="font-space-mono text-lg font-bold text-white">Gensyn</span>
        </div>
        <nav className="hidden md:flex items-center">
            <NavLink page={Page.Learn} currentPage={currentPage} onNavigate={onNavigate}>Learn</NavLink>
            <NavLink page={Page.About} currentPage={currentPage} onNavigate={onNavigate}>About</NavLink>
        </nav>
        <button 
          onClick={() => onNavigate(Page.Visualizer)} 
          className="hidden md:block px-5 py-2 text-sm bg-gray-800 text-[#00FFC6] font-semibold rounded-md border border-gray-700 hover:bg-[#00FFC6] hover:text-black hover:border-[#00FFC6] hover:shadow-[0_0_15px_#00FFC6] active:scale-95 transition-all duration-300"
        >
          Start Visualization
        </button>
      </div>
    </header>
  );
};

export default Header;