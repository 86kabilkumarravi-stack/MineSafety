import React from 'react';
import BrandLogo from './BrandLogo';

const Loader = () => {
  return (
    <div className="loader-container">
      <BrandLogo size={52} />
      <div className="loader-spinner"></div>
      <p>Loading MineSafe console...</p>
    </div>
  );
};

export default Loader;
