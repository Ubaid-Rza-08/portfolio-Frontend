import React from 'react';

const ErrorMessage = ({ title, message, onRetry }) => (
  <div className="bg-gradient-to-br from-red-500 to-red-600 text-white p-10 rounded-2xl text-center my-8 shadow-lg col-span-full">
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="opacity-90 text-sm mb-4">{message}</p>
    {onRetry && (
      <button 
        onClick={onRetry}
        className="mt-4 px-8 py-3 bg-white text-red-500 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
      >
        Retry Connection
      </button>
    )}
  </div>
);

export default ErrorMessage;