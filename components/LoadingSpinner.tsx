import React from 'react';

/**
 * A simple loading spinner component.
 */
const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-8">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
    </div>
  );
};

export default LoadingSpinner;
