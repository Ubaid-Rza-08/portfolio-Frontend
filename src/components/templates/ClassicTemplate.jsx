import React from 'react';
import Header from '../sections/Header';
import HeroSection from '../sections/HeroSection';
import StatsSection from '../sections/StatsSection';
import AboutSection from '../sections/AboutSection';
import PortfolioSection from '../sections/PortfolioSection';
import Footer from '../sections/Footer';

const ClassicTemplate = ({ user }) => {
  const navLinks = [
    { href: '#hero', text: 'Home' },
    { href: '#about', text: 'About' },
    { href: '#portfolio', text: 'Portfolio' },
    { href: '#contact', text: 'Contact' }
  ];

  return (
    <div className="bg-white min-h-screen">
      <Header user={user} template="classic" navLinks={navLinks} />
      <HeroSection user={user} template="classic" />
      <StatsSection user={user} template="classic" />
      <AboutSection user={user} template="classic" />
      <PortfolioSection user={user} template="classic" />
      <Footer user={user} template="classic" />
    </div>
  );
};

export default ClassicTemplate;