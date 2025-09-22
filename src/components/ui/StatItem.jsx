import React from 'react';

const StatItem = ({ stat, template }) => {
  const getStatStyles = () => {
    switch(template) {
      case 'modern':
        return 'bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-10 text-white hover:bg-opacity-15';
      case 'classic':
        return 'bg-gray-50 border border-gray-100 shadow-md text-gray-900 hover:bg-white hover:shadow-lg hover:border-blue-200';
      case 'executive':
        return 'bg-white bg-opacity-5 border border-white border-opacity-10 backdrop-blur-md text-white hover:bg-opacity-8';
      default:
        return 'bg-white shadow-md';
    }
  };

  const getNumberColor = () => {
    switch(template) {
      case 'modern':
        return 'text-white';
      case 'classic':
        return 'text-blue-600';
      case 'executive':
        return 'text-yellow-400';
      default:
        return 'text-blue-600';
    }
  };

  return (
    <div className={`text-center p-12 rounded-2xl transition-all duration-300 relative overflow-hidden hover:transform hover:-translate-y-2 ${getStatStyles()}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 opacity-0 hover:opacity-5 transition-opacity duration-300"></div>
      <div className="relative z-10">
        <div className={`w-18 h-18 mx-auto mb-8 rounded-full flex items-center justify-center text-3xl text-white shadow-lg ${
          template === 'executive' ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' : 'bg-gradient-to-br from-blue-500 to-blue-700'
        }`}>
          {stat.icon}
        </div>
        <div className={`text-6xl font-black mb-4 leading-none tracking-tight ${getNumberColor()}`}>
          {stat.number}
        </div>
        <div className={`font-semibold uppercase tracking-widest text-base ${
          template === 'classic' ? 'text-gray-700' : template === 'executive' ? 'text-white text-opacity-90' : 'text-white'
        }`}>
          {stat.label}
        </div>
      </div>
    </div>
  );
};

export default StatItem;