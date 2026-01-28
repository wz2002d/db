import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 bg-gray-900">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-10 animate-fade-in-up">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-lg opacity-75 animate-pulse"></div>
            <img 
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20avatar%20portrait%20modern%20style%20dark%20background&image_size=square" 
              alt="Avatar" 
              className="w-36 h-36 rounded-full mx-auto border-4 border-gray-800 relative z-10 object-cover"
            />
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up animation-delay-200">
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Hello, I'm [Your Name]
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-8 animate-fade-in-up animation-delay-400">
          I'm a [Your Profession] with experience in building modern web applications. 
          I specialize in React, TypeScript, and Tailwind CSS, creating responsive and user-friendly interfaces.
        </p>
        <div className="animate-fade-in-up animation-delay-600">
          <a href="#projects" className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
            View My Work
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
