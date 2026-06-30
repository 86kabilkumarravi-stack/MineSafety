import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const BrandLogo = ({ size = 44, className = '', alt = 'MineSafe logo' }) => {
  const { theme } = useTheme();
  const shellClassName = ['brand-logo-shell', className].filter(Boolean).join(' ');
  const src = theme === 'light'
    ? '/minesafe-logo-light.png?v=1'
    : '/minesafe-logo.png?v=2';

  return (
    <span className={shellClassName} style={{ width: size, height: size }}>
      <img src={src} alt={alt} className="brand-logo-image" />
    </span>
  );
};

export default BrandLogo;
