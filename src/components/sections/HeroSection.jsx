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
      case 'legal':
        return 'bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white relative overflow-hidden';
      case 'educational':
        return 'bg-gradient-to-br from-emerald-800 via-green-700 to-teal-800 text-white relative overflow-hidden';
      default:
        return 'bg-gray-50';
    }
  };

  const getContentLayout = () => {
    return template === 'classic' 
      ? 'grid grid-cols-1 lg:grid-cols-3 gap-10 sm:gap-20 items-center'
      : 'text-center';
  };

  const getImageStyles = () => {
    return template === 'classic'
      ? 'w-full h-80 sm:h-125 rounded-2xl object-cover shadow-xl transition-transform duration-300 hover:scale-102'
      : 'w-40 sm:w-55 h-40 sm:h-55 rounded-full object-cover border-4 sm:border-6 border-white border-opacity-20 shadow-2xl transition-all duration-300 hover:scale-105';
  };

  return (
    <section className={`pt-20 sm:pt-32 pb-16 sm:pb-24 ${getHeroStyles()}`} id="hero">
      {(template === 'modern' || template === 'executive' || template === 'legal' || template === 'educational') && (
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1.5px, transparent 1.5px)',
          backgroundSize: '60px 60px'
        }}></div>
      )}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className={getContentLayout()}>
          {template === 'classic' ? (
            <>
              <div className="lg:col-span-2">
                <h1 className="text-4xl sm:text-6xl font-black mb-6 tracking-tight leading-tight">
                  {user.name || 'Professional'}
                </h1>
                <div className="text-xl sm:text-2xl text-blue-600 font-bold mb-8 tracking-tight">
                  {user.title || 'Professional'}
                </div>
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-10 font-normal">
                  {user.description || 'Delivering exceptional results through expertise and commitment.'}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 flex-wrap">
                  <a href="#portfolio" className="inline-flex items-center gap-3 px-6 sm:px-10 py-3 sm:py-5 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-xl font-bold text-base sm:text-lg shadow-lg hover:transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                    <span>View Portfolio</span>
                    <span>→</span>
                  </a>
                  <a href="#contact" className="inline-flex items-center gap-3 px-6 sm:px-10 py-3 sm:py-5 bg-white text-gray-700 border-2 border-gray-200 rounded-xl font-bold text-base sm:text-lg shadow-md hover:bg-gray-50 hover:border-blue-200 hover:text-blue-700 hover:transform hover:-translate-y-1 transition-all duration-300">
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
                className={`${getImageStyles()} mx-auto mb-6 sm:mb-10`}
              />
              <h1 className="text-5xl sm:text-7xl font-black mb-6 tracking-tight text-shadow-lg">
                {user.name || (template === 'legal' ? 'Legal Expert' : template === 'educational' ? 'Educator' : 'Leader')}
              </h1>
              <div className={`text-2xl sm:text-3xl font-semibold mb-6 tracking-tight ${template === 'executive' || template === 'legal' ? 'text-blue-300' : template === 'educational' ? 'text-yellow-300' : 'text-white text-opacity-90'}`}>
                {user.title || (template === 'legal' ? 'Attorney at Law' : template === 'educational' ? 'Master Teacher' : 'Senior Professional')}
              </div>
              <p className="text-lg sm:text-xl max-w-3xl mx-auto mb-8 sm:mb-14 text-white text-opacity-90 leading-relaxed">
                {user.description || (template === 'legal' 
                  ? 'Providing expert legal counsel and representation with integrity and dedication.'
                  : template === 'educational'
                    ? 'Inspiring the next generation through innovative teaching and educational leadership.'
                    : 'Leading with vision and excellence.'
                )}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center flex-wrap">
                <a href="#portfolio" className={`inline-flex items-center gap-3 px-6 sm:px-10 py-3 sm:py-5 rounded-xl font-bold text-base sm:text-lg shadow-lg hover:transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ${
                  template === 'executive' || template === 'legal' 
                    ? 'bg-gradient-to-r from-blue-400 to-blue-600 text-white' 
                    : template === 'educational'
                      ? 'bg-gradient-to-r from-green-400 to-yellow-600 text-gray-900'
                      : 'bg-white bg-opacity-95 text-blue-700 backdrop-blur-md'
                }`}>
                  <span>{template === 'legal' ? 'View Cases' : template === 'educational' ? 'View Lessons' : 'View Portfolio'}</span>
                  <span>→</span>
                </a>
                <a href="#contact" className="inline-flex items-center gap-3 px-6 sm:px-10 py-3 sm:py-5 bg-white bg-opacity-10 text-white border-2 border-white border-opacity-20 rounded-xl font-bold text-base sm:text-lg backdrop-blur-md hover:bg-opacity-15 hover:border-opacity-30 hover:transform hover:-translate-y-1 transition-all duration-300">
                  <span>{template === 'legal' ? 'Schedule Consultation' : template === 'educational' ? 'Book Session' : 'Get In Touch'}</span>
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