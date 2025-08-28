
import React from 'react';

const PartlyCloudyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    <path d="M16 2v.11A5 5 0 0 1 11 7" />
    <path d="M12 12a4.2 4.2 0 0 0 4-4 .5.5 0 0 0-1 0 3.2 3.2 0 0 1-3 3 .5.5 0 0 0 0 1Z" />
  </svg>
);

export default PartlyCloudyIcon;
