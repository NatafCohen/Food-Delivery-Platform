import React, { createContext, useState, useContext, useEffect  } from 'react';
import { lightColors, darkColors } from '../styles/themeContextStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ThemeContext = createContext();
// Custom hook to use the ThemeContext
export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  // State to hold the current theme, defaulting to 'light'
  const [theme, setTheme] = useState('light');
  // Load the saved theme from AsyncStorage if there is one
  useEffect(() => {
      const loadTheme = async () => {
        const savedTheme = await AsyncStorage.getItem('wolt_theme');
        if (savedTheme) setTheme(savedTheme);
      };
      loadTheme();
    }, []);
  // Function to toggle between light and dark themes, and save the preference to AsyncStorage
  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    await AsyncStorage.setItem('wolt_theme', newTheme);
  };
  // Determine the colors based on the current theme
  const colors = theme === 'light' ? lightColors : darkColors;

  return (
    // Provide the theme context to child components
    <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};