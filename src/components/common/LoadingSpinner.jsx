import React from 'react';

const LoadingSpinner = () => (
  <div className="flex flex-col justify-center items-center h-72 gap-4">
    <div className="w-12 h-12 relative">
      <div className="absolute inset-0 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
      <div className="absolute top-1.5 left-1.5 w-9 h-9 border-2 border-transparent border-t-blue-300 rounded-full animate-spin-reverse"></div>
    </div>
    <div className="text-gray-600 font-medium text-sm">Loading professionals...</div>
  </div>
);

export default LoadingSpinner;