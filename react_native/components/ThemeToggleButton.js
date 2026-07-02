import React, { useContext } from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeContext } from '../context/ThemeContext';

const ThemeToggleButton = ({ style }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);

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