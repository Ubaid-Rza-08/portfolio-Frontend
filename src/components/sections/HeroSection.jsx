import React from 'react';

const HeroSection = ({ user, template }) => {
  const getHeroStyles = () => {
    switch(template) {
      case 'modern':
        return 'bg-gradient-to-br from-purple-600 to-purple-800 text-white relative overflow-hidden';
      case 'classic':
        return 'bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900';
      case 'executive':
        return 'bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden';
      default:
        return 'bg-gray-50';
    }
  };

  const getContentLayout = () => {
    return template === 'classic' 
      ? 'grid grid-cols-1 lg:grid-cols-3 gap-20 items-center'
      : 'text-center';
  };

  const getImageStyles = () => {
    return template === 'classic'
      ? 'w-full h-125 rounded-2xl object-cover shadow-xl transition-transform duration-300 hover:scale-102'
      : 'w-55 h-55 rounded-full object-cover border-6 border-white border-opacity-20 shadow-2xl transition-all duration-300 hover:scale-105';
  };

  return (
    <section className={`pt-32 pb-24 ${getHeroStyles()}`} id="hero">
      {(template === 'modern' || template === 'executive') && (
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1.5px, transparent 1.5px)',
          backgroundSize: '60px 60px'
        }}></div>
      )}
      
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className={getContentLayout()}>
          {template === 'classic' ? (
            <>
              <div className="lg:col-span-2">
                <h1 className="text-6xl font-black mb-6 tracking-tight leading-tight">
                  {user.name || 'Professional Executive'}
                </h1>
                <div className="text-2xl text-blue-600 font-bold mb-8 tracking-tight">
                  {user.title || 'Senior Executive'}
                </div>
                <p className="text-xl text-gray-600 leading-relaxed mb-10 font-normal">
                  {user.description || 'Delivering exceptional results through strategic leadership, innovative thinking, and a commitment to organizational excellence and sustainable growth.'}
                </p>
                <div className="flex gap-6 flex-wrap">
                  <a href="#portfolio" className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-xl font-bold text-lg shadow-lg hover:transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                    <span>View Portfolio</span>
                    <span>→</span>
                  </a>
                  <a href="#contact" className="inline-flex items-center gap-3 px-10 py-5 bg-white text-gray-700 border-2 border-gray-200 rounded-xl font-bold text-lg shadow-md hover:bg-gray-50 hover:border-blue-200 hover:text-blue-700 hover:transform hover:-translate-y-1 transition-all duration-300">
                    <span>Contact Me</span>
                  </a>
                </div>
              </div>
              <div>
                <img 
                  src={user.profileImageUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=800&fit=crop&crop=face'} 
                  alt={user.name} 
                  className={getImageStyles()}
                />
              </div>
            </>
          ) : (
            <div>
              <img 
                src={user.profileImageUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&h=500&fit=crop&crop=face'} 
                alt={user.name} 
                className={`${getImageStyles()} mx-auto mb-10`}
              />
              <h1 className="text-7xl font-black mb-6 tracking-tight text-shadow-lg">
                {user.name || 'Executive Leader'}
              </h1>
              <div className={`text-3xl font-semibold mb-6 tracking-tight ${template === 'executive' ? 'text-yellow-400' : 'text-white text-opacity-90'}`}>
                {user.title || template === 'executive' ? 'Chief Executive Officer' : 'Senior Executive'}
              </div>
              <p className="text-xl max-w-3xl mx-auto mb-14 text-white text-opacity-90 leading-relaxed">
                {user.description || (template === 'executive' 
                  ? 'Driving organizational transformation and sustainable growth through visionary leadership, strategic innovation, and operational excellence at the highest executive level.'
                  : 'Leading innovation and driving results with strategic vision, exceptional leadership skills, and a commitment to organizational excellence.'
                )}
              </p>
              <div className="flex gap-6 justify-center flex-wrap">
                <a href="#portfolio" className={`inline-flex items-center gap-3 px-10 py-5 rounded-xl font-bold text-lg shadow-lg hover:transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ${
                  template === 'executive' 
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-gray-900' 
                    : 'bg-white bg-opacity-95 text-blue-700 backdrop-blur-md'
                }`}>
                  <span>{template === 'executive' ? 'Executive Portfolio' : 'View Portfolio'}</span>
                  <span>→</span>
                </a>
                <a href="#contact" className="inline-flex items-center gap-3 px-10 py-5 bg-white bg-opacity-10 text-white border-2 border-white border-opacity-20 rounded-xl font-bold text-lg backdrop-blur-md hover:bg-opacity-15 hover:border-opacity-30 hover:transform hover:-translate-y-1 transition-all duration-300">
                  <span>{template === 'executive' ? 'Schedule Meeting' : 'Get In Touch'}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;