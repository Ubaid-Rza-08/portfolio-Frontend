import React from 'react';

const ContactCard = ({ user, template }) => {
  const contacts = [];
  
  if (user.email) {
    contacts.push({ icon: '✉️', label: 'Email', value: user.email, link: `mailto:${user.email}` });
  }
  if (user.phone) {
    contacts.push({ icon: '📞', label: 'Phone', value: user.phone, link: `tel:${user.phone}` });
  }
  if (user.location) {
    contacts.push({ icon: '📍', label: 'Location', value: user.location });
  }

  const getCardStyles = () => {
    switch(template) {
      case 'modern':
        return 'bg-white bg-opacity-10 backdrop-blur-xl border border-white border-opacity-10';
      case 'classic':
        return 'bg-gray-900 text-white shadow-xl';
      case 'executive':
        return 'bg-yellow-400 bg-opacity-10 backdrop-blur-xl border border-yellow-400 border-opacity-20';
      default:
        return 'bg-white shadow-lg';
    }
  };

  const getTitleColor = () => {
    switch(template) {
      case 'modern':
        return 'text-white';
      case 'classic':
        return 'text-white';
      case 'executive':
        return 'text-yellow-400';
      default:
        return 'text-gray-900';
    }
  };

  return (
    <div className={`p-12 rounded-3xl sticky top-28 ${getCardStyles()}`}>
      <h3 className={`text-2xl font-black mb-10 tracking-tight ${getTitleColor()}`}>
        {template === 'executive' ? 'Executive Contact' : 'Contact Information'}
      </h3>
      {contacts.length === 0 ? (
        <p className="opacity-80">Contact information available upon request</p>
      ) : (
        contacts.map((contact, index) => (
          <div key={index} className="flex items-center mb-8 p-6 rounded-2xl transition-all duration-300 relative overflow-hidden hover:transform hover:translate-x-2 bg-white bg-opacity-10">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white via-opacity-10 to-transparent transform -translate-x-full transition-transform duration-500 hover:translate-x-full"></div>
            <div className={`w-15 h-15 rounded-2xl flex items-center justify-center mr-6 text-2xl font-semibold text-white shadow-lg ${
              template === 'executive' ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' : 'bg-gradient-to-br from-blue-500 to-blue-700'
            }`}>
              {contact.icon}
            </div>
            <div className="relative z-10">
              <h4 className={`font-bold mb-2 text-lg ${template === 'classic' ? 'text-white' : template === 'executive' ? 'text-white' : 'text-white'}`}>
                {contact.label}
              </h4>
              {contact.link ? (
                <a href={contact.link} className={`text-base transition-colors ${
                  template === 'classic' ? 'text-gray-300 hover:text-white' : template === 'executive' ? 'text-white text-opacity-80 hover:text-yellow-400' : 'text-white text-opacity-80 hover:text-white'
                }`}>
                  {contact.value}
                </a>
              ) : (
                <p className={`text-base ${
                  template === 'classic' ? 'text-gray-300' : template === 'executive' ? 'text-white text-opacity-80' : 'text-white text-opacity-80'
                }`}>
                  {contact.value}
                </p>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ContactCard;