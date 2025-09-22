import React from 'react';
import Header from '../sections/Header';
import HeroSection from '../sections/HeroSection';
import StatsSection from '../sections/StatsSection';
import AboutSection from '../sections/AboutSection';
import PortfolioSection from '../sections/PortfolioSection';
import Footer from '../sections/Footer';

const ModernTemplate = ({ user }) => {
  const navLinks = [
    { href: '#hero', text: 'Home' },
    { href: '#about', text: 'About' },
    { href: '#portfolio', text: 'Portfolio' },
    { href: '#contact', text: 'Contact' }
  ];

  return (
    <div className="bg-gradient-to-br from-purple-600 to-purple-800 min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1.5px, transparent 1.5px)',
        backgroundSize: '60px 60px'
      }}></div>
      <Header user={user} template="modern" navLinks={navLinks} />
      <HeroSection user={user} template="modern" />
      <StatsSection user={user} template="modern" />
      <AboutSection user={user} template="modern" />
      <PortfolioSection user={user} template="modern" />
      <Footer user={user} template="modern" />
    </div>
  );
};

export default ModernTemplate;