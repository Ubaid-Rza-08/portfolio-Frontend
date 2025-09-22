import React from 'react';
import SocialLinks from '../ui/SocialLinks';

const Footer = ({ user, template }) => {
  const generateFooterDescription = () => {
    const parts = [];
    if (user.title) parts.push(user.title);
    if (user.location) parts.push(user.location);
    if (user.experienceYear) parts.push(`${user.experienceYear}+ years of executive experience`);
    
    return parts.length > 0 
      ? parts.join(' • ')
      : 'Professional excellence through strategic leadership and innovative thinking';
  };

  const getFooterStyles = () => {
    switch(template) {
      case 'modern':
        return 'bg-black bg-opacity-20 backdrop-blur-xl text-white';
      case 'classic':
        return 'bg-gray-900 text-white';
      case 'executive':
        return 'bg-black bg-opacity-30 text-white';
      default:
        return 'bg-gray-900 text-white';
    }
  };

  const getLogoColor = () => {
    switch(template) {
      case 'modern':
        return 'text-white';
      case 'classic':
        return 'text-white';
      case 'executive':
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent';
      default:
        return 'text-white';
    }
  };

  return (
    <footer className={`py-20 text-center relative ${getFooterStyles()}`} id="contact">
      <div className="max-w-6xl mx-auto px-8">
        <h3 className={`text-5xl font-black mb-6 tracking-tight ${getLogoColor()}`}>
          {user.name || 'Executive Portfolio'}
        </h3>
        <p className="text-xl mb-12 opacity-80 max-w-2xl mx-auto">
          {generateFooterDescription()}
        </p>
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-8 uppercase tracking-widest">
            {template === 'executive' ? 'Executive Networks' : 'Professional Networks'}
          </h3>
          <SocialLinks user={user} template={template} />
        </div>
        <div className="border-t border-white border-opacity-10 pt-8">
          <p className="text-base opacity-70">
            © 2025 {user.name || 'Executive Leader'}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;