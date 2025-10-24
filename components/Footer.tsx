import React from 'react';

export const Footer: React.FC = () => {
  const currentDate = new Date().toISOString().split('T')[0];

  return (
    <footer className="w-full mt-12 pb-6 text-center text-gray-500 text-sm">
      <div className="max-w-4xl mx-auto px-4 flex justify-between items-center">
        <p>Powered by <strong>ABOL</strong></p>
        <p>Last updated: {currentDate}</p>
      </div>
    </footer>
  );
};
