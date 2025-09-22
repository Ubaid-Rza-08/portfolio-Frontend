import React from 'react';

const ContinueButton = ({ selectedUser, selectedTemplate, onContinue, loading }) => {
  const canContinue = selectedUser && selectedTemplate;

  return (
    <button 
      className={`inline-flex items-center gap-3 px-12 py-5 rounded-xl text-lg font-bold transition-all duration-300 relative overflow-hidden ${
        canContinue 
          ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg hover:transform hover:-translate-y-1 hover:shadow-xl cursor-pointer'
          : 'bg-gray-300 text-gray-500 opacity-40 cursor-not-allowed'
      } ${loading ? 'pointer-events-none' : ''}`}
      onClick={canContinue && !loading ? onContinue : undefined}
      disabled={!canContinue || loading}
    >
      <span className={loading ? 'opacity-0' : ''}>
        {selectedUser && selectedTemplate 
          ? `View ${selectedUser.name}'s Portfolio` 
          : selectedUser 
            ? 'Select a Template'
            : selectedTemplate 
              ? 'Select a Professional'
              : 'Select Professional & Template'
        }
      </span>
      {loading ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-white border-opacity-30 border-t-white rounded-full animate-spin"></div>
        </div>
      ) : (
        <span>→</span>
      )}
    </button>
  );
};

export default ContinueButton;