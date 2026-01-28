import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-900 border-b border-gray-800 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Portfolio</h1>
        <nav>
          <ul className="flex space-x-6">
            <li><a href="#home" className="hover:text-gray-400 transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-gray-400 transition-colors">About</a></li>
            <li><a href="#projects" className="hover:text-gray-400 transition-colors">Projects</a></li>
            <li><a href="#contact" className="hover:text-gray-400 transition-colors">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
