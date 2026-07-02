import React, { createContext, useState, useContext, useEffect  } from 'react';
import { lightColors, darkColors } from '../styles/themeContextStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
      const loadTheme = async () => {
        const savedTheme = await AsyncStorage.getItem('wolt_theme');
        if (savedTheme) setTheme(savedTheme);
      };
      loadTheme();
    }, []);

  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    await AsyncStorage.setItem('wolt_theme', newTheme);
  };

  const colors = theme === 'light' ? lightColors : darkColors;

  return (
    <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};