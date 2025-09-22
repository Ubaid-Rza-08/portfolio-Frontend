import React from 'react';
import UserCard from './UserCard';
import TemplateCard from './TemplateCard';
import ContinueButton from './ContinueButton';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorMessage from '../common/ErrorMessage';

const SelectionScreen = ({ users, loading, error, selectedUser, selectedTemplate, onUserSelect, onTemplateSelect, onContinue, onRetry }) => (
  <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-900 relative flex items-center justify-center p-4 sm:p-8">
    <div className="absolute inset-0 opacity-30" style={{
      backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1.5px, transparent 1.5px)',
      backgroundSize: '60px 60px'
    }}></div>
    
    <div className="bg-white bg-opacity-98 backdrop-blur-xl rounded-3xl p-6 sm:p-14 shadow-2xl max-w-7xl w-full relative z-10 border border-white border-opacity-20">
      <div className="text-center mb-8 sm:mb-16">
        <h1 className="text-4xl sm:text-6xl font-black bg-gradient-to-r from-blue-600 to-blue-900 bg-clip-text text-transparent mb-4 tracking-tight">
          Executive Portfolio
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 font-normal max-w-2xl mx-auto leading-relaxed">
          Select a professional and choose your preferred template design
        </p>
      </div>

      <div className="mb-8 sm:mb-16">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 text-center relative">
          Choose Professional
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-15 h-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full"></div>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8 mb-4 sm:mb-8">
          {loading ? (
            <div className="col-span-full">
              <LoadingSpinner />
            </div>
          ) : error ? (
            <ErrorMessage 
              title="Connection Error"
              message="Unable to connect to the backend service. Please ensure your Spring Boot server is running on localhost:8080"
              onRetry={onRetry}
            />
          ) : users.length === 0 ? (
            <ErrorMessage 
              title="No Professionals Found"
              message="The database appears to be empty. Please add some user profiles to your backend."
            />
          ) : (
            users.map(user => (
              <UserCard 
                key={user.id} 
                user={user} 
                isSelected={selectedUser?.id === user.id}
                onSelect={() => onUserSelect(user)}
              />
            ))
          )}
        </div>
      </div>

      <div className="mb-8 sm:mb-16">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 text-center relative">
          Choose Design Template
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-15 h-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full"></div>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8">
          {['modern', 'classic', 'executive', 'legal', 'educational'].map(template => (
            <TemplateCard 
              key={template} 
              template={template} 
              isSelected={selectedTemplate === template}
              onSelect={() => onTemplateSelect(template)}
            />
          ))}
        </div>
      </div>

      <div className="text-center pt-4 sm:pt-8 border-t border-gray-200">
        <ContinueButton 
          selectedUser={selectedUser}
          selectedTemplate={selectedTemplate}
          onContinue={onContinue}
        />
      </div>
    </div>
  </div>
);

export default SelectionScreen;