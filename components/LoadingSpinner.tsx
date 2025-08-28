
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center my-12">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-teal-400"></div>
        <p className="text-gray-400 mt-4 text-lg">AI is analyzing weather data...</p>
    </div>
  );
};

export default LoadingSpinner;
