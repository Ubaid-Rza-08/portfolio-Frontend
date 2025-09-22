import React from 'react';

const UserCard = ({ user, isSelected, onSelect }) => (
  <div 
    className={`bg-white border-2 rounded-2xl p-8 text-center cursor-pointer transition-all duration-400 relative overflow-hidden hover:transform hover:-translate-y-2 hover:shadow-xl ${
      isSelected ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 transform -translate-y-1 shadow-lg' : 'border-gray-100 hover:border-blue-300'
    }`}
    onClick={onSelect}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect()}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 opacity-0 transition-opacity duration-400 hover:opacity-3"></div>
    <div className="relative z-10">
      <img 
        src={user.profileImageUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'} 
        alt={user.name || 'Professional'} 
        className={`w-25 h-25 rounded-full object-cover mx-auto mb-6 border-4 transition-all duration-300 shadow-md ${
          isSelected ? 'border-blue-500 shadow-lg' : 'border-gray-100 hover:border-blue-200 hover:shadow-lg'
        }`}
      />
      <div className="text-xl font-bold text-gray-900 mb-2 tracking-tight">{user.name || 'Professional'}</div>
      <div className="text-gray-600 font-medium text-base">{user.title || 'Executive'}</div>
      <div className={`inline-block mt-4 px-4 py-2 rounded-full text-sm font-semibold ${
        isSelected ? 'bg-blue-100 text-blue-700' : 'bg-gray-50 text-gray-700'
      }`}>
        {user.experienceYear ? `${user.experienceYear}+ years experience` : 'Experienced Professional'}
      </div>
    </div>
  </div>
);

export default UserCard;