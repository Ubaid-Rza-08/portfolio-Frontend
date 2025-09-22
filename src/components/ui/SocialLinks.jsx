import React from 'react';

const SocialLinks = ({ user, template }) => {
  const links = [];
  
  if (user.linkedInUrl) links.push({ platform: 'LinkedIn', url: user.linkedInUrl, label: 'LI' });
  if (user.twitterUrl) links.push({ platform: 'Twitter', url: user.twitterUrl, label: 'TW' });
  if (user.faceBookUrl) links.push({ platform: 'Facebook', url: user.faceBookUrl, label: 'FB' });
  if (user.instaUrl) links.push({ platform: 'Instagram', url: user.instaUrl, label: 'IG' });
  if (user.dribbleUrl) links.push({ platform: 'Dribbble', url: user.dribbleUrl, label: 'DR' });
  if (user.otherUrl) links.push({ platform: 'Website', url: user.otherUrl, label: 'WEB' });

  if (links.length === 0) {
    return <p className="opacity-70 text-base">Professional networks available upon request</p>;
  }

  const getLinkStyles = () => {
    return template === 'executive' 
      ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' 
      : 'bg-gradient-to-br from-blue-400 to-blue-600';
  };

  return (
    <div className="flex justify-center gap-6 flex-wrap">
      {links.map((link, index) => (
        <a 
          key={index}
          href={link.url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className={`w-15 h-15 rounded-full flex items-center justify-center text-white text-sm font-bold transition-all duration-300 relative overflow-hidden hover:transform hover:-translate-y-2 hover:scale-110 hover:shadow-xl ${getLinkStyles()}`}
          title={link.platform}
        >
          <span className="relative z-10">{link.label}</span>
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;