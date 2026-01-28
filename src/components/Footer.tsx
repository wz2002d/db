import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-400">
          © {currentYear} Portfolio Website. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
