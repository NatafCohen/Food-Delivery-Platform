import React, { createContext, useState, useEffect } from 'react';

// create the context that will hold our light/dark mode preference globally
export const ThemeContext = createContext();

// wrapper component that goes around the app to provide the theme to everything inside
export const ThemeProvider = ({ children }) => {
  // set up the theme state, if they don't have a saved preference, we default to 'light' mode.
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('wolt_theme') || 'light';
  });

  // whenever the theme state changes, automatically save the new choice to localStorage
  useEffect(() => {
    localStorage.setItem('wolt_theme', theme);
  }, [theme]);

  // toggle switch to flip back and forth between light and dark mode
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};