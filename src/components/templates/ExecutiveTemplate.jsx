import React from 'react';
import Header from '../sections/Header';
import HeroSection from '../sections/HeroSection';
import StatsSection from '../sections/StatsSection';
import AboutSection from '../sections/AboutSection';
import PortfolioSection from '../sections/PortfolioSection';
import Footer from '../sections/Footer';

const ExecutiveTemplate = ({ user }) => {
  const navLinks = [
    { href: '#hero', text: 'Home' },
    { href: '#about', text: 'About' },
    { href: '#portfolio', text: 'Portfolio' },
    { href: '#contact', text: 'Contact' }
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 2px, transparent 2px)',
        backgroundSize: '80px 80px'
      }}></div>
      <Header user={user} template="executive" navLinks={navLinks} />
      <HeroSection user={user} template="executive" />
      <StatsSection user={user} template="executive" />
      <AboutSection user={user} template="executive" />
      <PortfolioSection user={user} template="executive" />
      <Footer user={user} template="executive" />
    </div>
  );
};

export default ExecutiveTemplate;