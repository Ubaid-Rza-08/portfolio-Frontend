import React from 'react';

const PortfolioItem = ({ item, template }) => {
  const getItemStyles = () => {
    switch(template) {
      case 'modern':
        return 'bg-white bg-opacity-10 backdrop-blur-xl border border-white border-opacity-10 hover:bg-opacity-15 hover:shadow-2xl';
      case 'classic':
        return 'bg-white border border-gray-200 shadow-lg hover:shadow-2xl hover:border-blue-300';
      case 'executive':
        return 'bg-white bg-opacity-5 border border-white border-opacity-10 backdrop-blur-xl hover:bg-opacity-8 hover:shadow-2xl';
      default:
        return 'bg-white shadow-lg hover:shadow-xl';
    }
  };

  const getTitleColor = () => {
    switch(template) {
      case 'modern':
      case 'executive':
        return 'text-white';
      case 'classic':
        return 'text-gray-900';
      default:
        return 'text-gray-900';
    }
  };

  const getDescriptionColor = () => {
    switch(template) {
      case 'modern':
      case 'executive':
        return 'text-white text-opacity-85';
      case 'classic':
        return 'text-gray-600';
      default:
        return 'text-gray-600';
    }
  };

  const getTagStyles = () => {
    switch(template) {
      case 'modern':
        return 'bg-white bg-opacity-10 text-white text-opacity-90';
      case 'classic':
        return 'bg-blue-50 text-blue-700';
      case 'executive':
        return 'bg-yellow-400 bg-opacity-10 text-yellow-400';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className={`rounded-3xl overflow-hidden transition-all duration-400 hover:transform hover:-translate-y-3 ${getItemStyles()}`}>
      <img 
        src={item.image} 
        alt={item.title} 
        className="w-full h-62.5 object-cover transition-transform duration-400 hover:scale-105"
      />
      <div className="p-10">
        <h3 className={`text-2xl font-black mb-5 tracking-tight ${getTitleColor()}`}>
          {item.title}
        </h3>
        <p className={`leading-relaxed mb-6 text-base ${getDescriptionColor()}`}>
          {item.description}
        </p>
        <div className="flex flex-wrap gap-3">
          {item.tags.map((tag, index) => (
            <span 
              key={index} 
              className={`px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide ${getTagStyles()}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortfolioItem;