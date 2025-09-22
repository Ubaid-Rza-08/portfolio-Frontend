import React from 'react';

const TemplateCard = ({ template, isSelected, onSelect }) => {
  const templates = {
    modern: {
      name: 'Modern Corporate',
      description: 'Contemporary gradient design with glassmorphism effects and modern typography',
      features: ['Gradient', 'Glass Effects', 'Creative'],
      icon: '🎨',
      preview: 'bg-gradient-to-br from-purple-600 to-purple-800'
    },
    classic: {
      name: 'Classic Professional',
      description: 'Traditional business layout with clean typography and structured sections',
      features: ['Clean', 'Traditional', 'Business'],
      icon: '📋',
      preview: 'bg-gradient-to-br from-gray-50 to-gray-200'
    },
    executive: {
      name: 'Executive Premium',
      description: 'Luxury dark theme with gold accents for C-level executives and senior leaders',
      features: ['Luxury', 'Premium', 'Executive'],
      icon: '👔',
      preview: 'bg-gradient-to-br from-blue-900 to-purple-900'
    },
    legal: {
      name: 'Legal Professional',
      description: 'Elegant design for lawyers and attorneys with professional typography and trust-building elements',
      features: ['Professional', 'Trustworthy', 'Legal'],
      icon: '⚖️',
      preview: 'bg-gradient-to-br from-blue-800 to-gray-900'
    },
    educational: {
      name: 'Educational Portfolio',
      description: 'Vibrant design for teachers and educators with interactive elements and clean organization',
      features: ['Vibrant', 'Educational', 'Interactive'],
      icon: '📚',
      preview: 'bg-gradient-to-br from-green-500 to-yellow-500'
    }
  };

  const templateData = templates[template];

  return (
    <div 
      className={`bg-white border-2 rounded-2xl overflow-hidden cursor-pointer transition-all duration-400 hover:transform hover:-translate-y-2 hover:shadow-xl ${
        isSelected ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg' : 'border-gray-100 hover:border-blue-300'
      }`}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect()}
    >
      <div className={`w-full h-40 sm:h-50 flex items-center justify-center text-4xl sm:text-5xl relative overflow-hidden ${templateData.preview}`}>
        <div className="absolute inset-0 opacity-50" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>
        <span className="relative z-10">{templateData.icon}</span>
      </div>
      <div className="p-4 sm:p-8">
        <div className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 tracking-tight">{templateData.name}</div>
        <div className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">{templateData.description}</div>
        <div className="flex flex-wrap gap-2">
          {templateData.features.map((feature, index) => (
            <span 
              key={index} 
              className={`px-2 sm:px-3.5 py-1 sm:py-2 rounded-xl text-xs font-medium ${
                isSelected ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
              }`}
            >
              {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;