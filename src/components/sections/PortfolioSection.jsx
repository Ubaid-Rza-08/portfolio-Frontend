import React from 'react';
import PortfolioItem from '../ui/PortfolioItem';

const PortfolioSection = ({ user, template }) => {
  const portfolioItems = [];

  if (user.image1Url && user.description1) {
    portfolioItems.push({
      image: user.image1Url,
      title: user.serviceTitle || 'Strategic Initiative',
      description: user.description1,
      tags: ['Strategy', 'Leadership', 'Innovation']
    });
  }

  if (user.image2Url && user.description2) {
    portfolioItems.push({
      image: user.image2Url,
      title: 'Organizational Development',
      description: user.description2,
      tags: ['Management', 'Development', 'Growth']
    });
  }

  if (user.image3Url && user.description3) {
    portfolioItems.push({
      image: user.image3Url,
      title: 'Business Transformation',
      description: user.description3,
      tags: ['Transformation', 'Excellence', 'Results']
    });
  }

  if (user.image4Url && user.description4) {
    portfolioItems.push({
      image: user.image4Url,
      title: 'Executive Achievement',
      description: user.description4,
      tags: ['Achievement', 'Success', 'Impact']
    });
  }

  const getTitleColor = () => template === 'classic' ? 'text-gray-900' : 'text-white';
  const getSubtitleColor = () => template === 'classic' ? 'text-gray-600' : 'text-white text-opacity-80';

  return (
    <section className={`py-24 ${template === 'classic' ? 'bg-white' : ''}`} id="portfolio">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className={`text-5xl font-black mb-6 tracking-tight ${getTitleColor()}`}>
            {template === 'executive' ? 'Strategic Portfolio' : 'Portfolio'}
          </h2>
          <p className={`text-xl max-w-2xl mx-auto leading-relaxed ${getSubtitleColor()}`}>
            {template === 'executive' 
              ? 'Transformational initiatives and executive achievements'
              : template === 'classic'
                ? 'Key projects and strategic achievements' 
                : 'Strategic initiatives and successful project outcomes'
            }
          </p>
        </div>
        {portfolioItems.length === 0 ? (
          <div className="text-center py-16 opacity-80">
            <div className="text-6xl mb-6">📁</div>
            <h3 className={`text-2xl font-semibold mb-2 ${getTitleColor()}`}>Portfolio Coming Soon</h3>
            <p className={getSubtitleColor()}>Project showcase will be available shortly</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {portfolioItems.map((item, index) => (
              <PortfolioItem key={index} item={item} template={template} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PortfolioSection;