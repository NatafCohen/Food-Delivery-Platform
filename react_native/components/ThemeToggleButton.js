import React, { useContext } from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeContext } from '../context/ThemeContext';

// A button component that toggles between light and dark themes using the ThemeContext. It displays a sun or moon icon based on the current theme.
const ThemeToggleButton = ({ style }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
// The button's icon changes based on the current theme, providing a visual cue to the user about the active theme.
  return (
    <TouchableOpacity 
      onPress={toggleTheme} 
      style={[{ padding: 8, borderRadius: 20 }, style]}
    >
      <Ionicons 
        name={theme === 'light' ? 'moon' : 'sunny'} 
        size={24} 
        color={theme === 'light' ? '#1b2e42' : '#FFD700'} 
      />
    </TouchableOpacity>
  );
};

export default ThemeToggleButton;