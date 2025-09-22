import React from 'react';

const BackButton = ({ onBack, visible }) => (
  <button 
    className={`fixed top-6 left-6 bg-white bg-opacity-95 backdrop-blur-lg border border-gray-200 text-gray-700 px-6 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 z-50 flex items-center gap-2.5 shadow-lg hover:bg-white hover:transform hover:-translate-x-1 hover:shadow-xl hover:border-blue-200 hover:text-blue-600 ${visible ? 'flex' : 'hidden'}`}
    onClick={onBack}
  >
    <span className="transition-transform hover:-translate-x-0.5">←</span>
    <span>Back to Selection</span>
  </button>
);

export default BackButton;