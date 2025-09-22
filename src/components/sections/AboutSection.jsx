import React from 'react';
import ContactCard from '../ui/ContactCard';
import { formatTime } from '../../utils/helpers';

const AboutSection = ({ user, template }) => {
  const generateScheduleContent = () => {
    if (!user.day && !user.openTime && !user.closeTime) return null;

    const getScheduleStyles = () => {
      switch(template) {
        case 'modern':
        case 'executive':
          return 'bg-white bg-opacity-10 backdrop-blur-md';
        case 'classic':
          return 'bg-gray-100 border border-gray-200';
        default:
          return 'bg-gray-100';
      }
    };

    const getTextColor = () => template === 'classic' ? 'text-gray-900' : 'text-white';
    const getSubtextColor = () => template === 'classic' ? 'text-gray-700' : 'text-white text-opacity-90';

    return (
      <div className={`mt-12 p-8 rounded-2xl ${getScheduleStyles()}`}>
        <h4 className={`text-xl font-bold mb-6 ${getTextColor()}`}>Availability</h4>
        {user.day && (
          <div className="flex items-center mb-4 gap-4">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-xl">📅</div>
            <div>
              <strong className={getTextColor()}>Days:</strong>{' '}
              <span className={getSubtextColor()}>{user.day}</span>
            </div>
          </div>
        )}
        {user.openTime && user.closeTime && (
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-xl">⏰</div>
            <div>
              <strong className={getTextColor()}>Hours:</strong>{' '}
              <span className={getSubtextColor()}>
                {formatTime(user.openTime)} - {formatTime(user.closeTime)}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  };

  const generateExpertiseContent = () => {
    const expertiseAreas = [
      'Strategic Planning', 'Leadership Development', 'Organizational Growth',
      'Change Management', 'Team Building', 'Business Development'
    ];

    const getTagStyles = () => {
      switch(template) {
        case 'modern':
          return 'bg-white bg-opacity-10 text-white text-opacity-90';
        case 'executive':
          return 'bg-yellow-400 bg-opacity-10 text-yellow-400 border border-yellow-400 border-opacity-20';
        case 'classic':
          return 'bg-blue-50 text-blue-700 border border-blue-200';
        default:
          return 'bg-gray-100 text-gray-700';
      }
    };

    const getTitleColor = () => template === 'classic' ? 'text-gray-900' : 'text-white';

    return (
      <div className="mt-12">
        <h4 className={`text-xl font-bold mb-6 ${getTitleColor()}`}>Core Expertise</h4>
        <div className="flex flex-wrap gap-4">
          {expertiseAreas.map((area, index) => (
            <span key={index} className={`px-6 py-3 rounded-full text-sm font-semibold ${getTagStyles()}`}>
              {area}
            </span>
          ))}
        </div>
      </div>
    );
  };

  const getAboutStyles = () => {
    switch(template) {
      case 'modern':
        return 'bg-white bg-opacity-10 backdrop-blur-xl border border-white border-opacity-10';
      case 'classic':
        return 'bg-white border border-gray-200 shadow-lg';
      case 'executive':
        return 'bg-white bg-opacity-5 backdrop-blur-xl border border-white border-opacity-10';
      default:
        return 'bg-white shadow-lg';
    }
  };

  const getTitleColor = () => template === 'classic' ? 'text-gray-900' : 'text-white';
  const getTextColor = () => template === 'classic' ? 'text-gray-700' : 'text-white text-opacity-90';

  return (
    <section className={`py-24 ${template === 'classic' ? 'bg-gray-50' : ''}`} id="about">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className={`text-5xl font-black mb-6 tracking-tight ${
            template === 'classic' ? 'text-gray-900' : 'text-white'
          }`}>
            {template === 'executive' ? 'Executive Leadership' : template === 'classic' ? 'Professional Background' : 'About Me'}
          </h2>
          <p className={`text-xl max-w-2xl mx-auto leading-relaxed ${
            template === 'classic' ? 'text-gray-600' : 'text-white text-opacity-80'
          }`}>
            {template === 'executive' 
              ? 'Strategic vision and operational excellence at the C-suite level'
              : template === 'classic'
                ? 'Experience, expertise, and commitment to excellence' 
                : 'Professional excellence through strategic leadership and innovation'
            }
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 items-start">
          <div className={`lg:col-span-2 p-12 rounded-3xl relative overflow-hidden hover:bg-opacity-15 transition-all duration-300 ${getAboutStyles()}`}>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 opacity-0 hover:opacity-2 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <h3 className={`text-4xl font-black mb-8 tracking-tight ${getTitleColor()}`}>
                {template === 'executive' ? 'Visionary Leadership' : template === 'classic' ? 'Executive Excellence' : 'Executive Leadership'}
              </h3>
              <p className={`text-xl leading-relaxed mb-10 ${getTextColor()}`}>
                {user.description || (template === 'executive'
                  ? 'As a senior executive, I specialize in organizational transformation, strategic planning, and driving sustainable growth. My leadership philosophy centers on empowering teams, fostering innovation, and delivering exceptional value to all stakeholders through data-driven decision making and strategic vision.'
                  : template === 'classic'
                    ? 'With a proven track record in executive leadership, I bring strategic vision and operational excellence to every challenge. My experience spans multiple industries and functional areas, with a focus on driving sustainable growth and organizational transformation.'
                    : 'With extensive experience in executive leadership, I specialize in strategic planning, organizational development, and driving sustainable growth. My approach combines analytical thinking with creative problem-solving to deliver exceptional results for stakeholders and teams.'
                )}
              </p>
              {generateScheduleContent()}
              {generateExpertiseContent()}
            </div>
          </div>
          <ContactCard user={user} template={template} />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;