import React from 'react';
import { useScrollEffects } from '../../hooks/useScrollEffects';

const Header = ({ user, template, navLinks }) => {
  useScrollEffects();

  const getHeaderStyles = () => {
    switch(template) {
      case 'modern':
        return 'bg-white bg-opacity-95 backdrop-blur-xl border-b border-black border-opacity-5';
      case 'classic':
        return 'bg-gray-900 text-white shadow-lg';
      case 'executive':
        return 'bg-gray-900 bg-opacity-95 backdrop-blur-xl border-b border-white border-opacity-10';
      case 'legal':
        return 'bg-blue-900 bg-opacity-95 backdrop-blur-xl border-b border-white border-opacity-10 text-white';
      case 'educational':
        return 'bg-green-700 bg-opacity-95 backdrop-blur-xl border-b border-white border-opacity-10 text-white';
      default:
        return 'bg-white shadow-md';
    }
  };

  const getLogoColor = () => {
    switch(template) {
      case 'modern':
        return 'bg-gradient-to-r from-blue-600 to-blue-900 bg-clip-text text-transparent';
      case 'classic':
        return 'text-white';
      case 'executive':
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent';
      case 'legal':
        return 'bg-gradient-to-r from-blue-300 to-gray-300 bg-clip-text text-transparent';
      case 'educational':
        return 'bg-gradient-to-r from-green-300 to-yellow-300 bg-clip-text text-transparent';
      default:
        return 'text-gray-900';
    }
  };

  const getNavLinkStyles = () => {
    switch(template) {
      case 'modern':
        return 'text-gray-600 hover:text-blue-600 data-[active]:text-blue-600';
      case 'classic':
        return 'text-gray-300 hover:text-blue-400 data-[active]:text-blue-400';
      case 'executive':
        return 'text-white text-opacity-70 hover:text-yellow-400 data-[active]:text-yellow-400';
      case 'legal':
        return 'bg-slate-900 bg-opacity-95 backdrop-blur-xl border-b border-white border-opacity-10 text-white';
      case 'educational':
        return 'bg-emerald-800 bg-opacity-95 backdrop-blur-xl border-b border-white border-opacity-10 text-white';
      default:
        return 'text-gray-600 hover:text-blue-600';
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 py-3 sm:py-4 transition-all duration-300 ${getHeaderStyles()}`} data-header>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex justify-between items-center">
        <div className={`text-2xl sm:text-3xl font-black tracking-tight ${getLogoColor()}`}>
          {user.name?.split(' ')[0] || 'Portfolio'}
        </div>
        <nav className="hidden sm:flex gap-6 sm:gap-10">
          {navLinks.map((link, index) => (
            <a 
              key={index}
              href={link.href} 
              className={`font-semibold text-sm sm:text-base relative transition-all duration-300 tracking-tight after:content-[''] after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-1 after:bg-gradient-to-r after:from-blue-500 after:to-blue-700 after:rounded-full after:transition-all after:duration-300 hover:after:w-full data-[active]:after:w-full ${getNavLinkStyles()}`}
            >
              {link.text}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;