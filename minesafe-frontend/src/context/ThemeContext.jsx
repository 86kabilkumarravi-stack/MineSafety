import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'dark';

  const savedTheme = localStorage.getItem('minesafeTheme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme;
  }

  return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
};

const setThemeAssets = (theme) => {
  const iconHref = theme === 'light' ? '/minesafe-logo-light.png?v=1' : '/minesafe-logo.png?v=2';
  const iconLinks = document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]');

  iconLinks.forEach((link) => {
    link.setAttribute('href', iconHref);
  });
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');

    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    localStorage.setItem('minesafeTheme', theme);
    setThemeAssets(theme);

    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#0b0f19' : '#f4f7fb');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, isDarkMode: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
