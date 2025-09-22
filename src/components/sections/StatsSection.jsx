import React from 'react';
import StatItem from '../ui/StatItem';

const StatsSection = ({ user, template }) => {
  const stats = [
    { icon: '📈', number: `${user.experienceYear || '15'}+`, label: 'Years Leadership' },
    { icon: '🏆', number: '250+', label: 'Projects Led' },
    { icon: '🎯', number: '99%', label: 'Success Rate' },
    { icon: '👥', number: '50+', label: 'Team Members' }
  ];

  const getSectionStyles = () => {
    switch(template) {
      case 'modern':
        return 'bg-black bg-opacity-10 backdrop-blur-xl';
      case 'classic':
        return 'bg-white border-t border-b border-gray-200';
      case 'executive':
        return 'bg-black bg-opacity-20';
      default:
        return 'bg-gray-50';
    }
  };

  return (
    <section className={`py-24 relative ${getSectionStyles()}`}>
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((stat, index) => (
            <StatItem key={index} stat={stat} template={template} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;