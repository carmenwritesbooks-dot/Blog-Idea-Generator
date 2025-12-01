import React from 'react';

/**
 * Header component for the Blog Post Idea Generator application.
 * Displays the application title and a welcoming message.
 */
const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 md:px-8 bg-white shadow-sm border-b-2 border-indigo-500">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center">
        <h1 className="text-3xl font-extrabold text-indigo-700 mb-2 sm:mb-0">
          Blog Idea Generator
        </h1>
        <p className="text-lg text-gray-600 text-center sm:text-right">
          Boost your content strategy!
        </p>
      </div>
    </header>
  );
};

export default Header;
