import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0f0d] border-t border-gray-800">
      <div className="container mx-auto px-6 py-8 text-center text-gray-500 text-sm">
        <div className="flex justify-center gap-6 mb-4">
          <a href="https://docs.gensyn.ai" target="_blank" rel="noopener noreferrer" className="hover:text-[#00FFC6] transition-colors">Docs</a>
          <a href="https://x.com/gensynai" target="_blank" rel="noopener noreferrer" className="hover:text-[#00FFC6] transition-colors">X/Twitter</a>
        </div>
        <p>© {new Date().getFullYear()} Gensyn Community | Made with ❤️ by <a href="https://x.com/web3manish" target="_blank" rel="noopener noreferrer" className="hover:text-[#00FFC6] transition-colors">Manish</a></p>
      </div>
    </footer>
  );
};

export default Footer;