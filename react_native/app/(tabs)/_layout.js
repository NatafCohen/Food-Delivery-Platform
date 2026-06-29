import React, { useContext } from 'react';
import { View } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { ThemeContext } from '../../context/ThemeContext';


export default function TabsLayout() {
  const { user } = useAuth();
  const { theme } = useContext(ThemeContext);

  const isGuest = !user;

  const backgroundColor = theme === 'light' ? '#ffffff' : '#1C1C1E';
  const borderTopColor = theme === 'light' ? '#eeeeee' : '#333333';

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor,
          borderTopColor,
          elevation: 5,
          shadowOpacity: 0.1,
          height: 60, 
        },
        tabBarActiveTintColor: '#00C2E8',
        tabBarInactiveTintColor: '#8E8E93',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: 'Home Page',
          tabBarIcon: ({ size, color, focused }) => (
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          width: focused ? 56 : size,
          height: focused ? 56 : size,
          borderRadius: focused ? 28 : 0,
          backgroundColor: focused ? '#00C2E8' : 'transparent',
          top: focused ? -15 : 0, 
          elevation: focused ? 5 : 0,
        }}
      >
        <Ionicons 
           name={focused ? "home" : "home-outline"} 
           size={focused ? 28 : size} 
           color={focused ? "#fff" : color} 
        />
      </View>
    ),
        }}
      />

<Tabs.Screen
  name="profile"
  options={{
    tabBarLabel: 'Profile',
    href: isGuest ? null : '/profile',
    tabBarIcon: ({ size, color, focused }) => (
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          width: focused ? 56 : size,
          height: focused ? 56 : size,
          borderRadius: focused ? 28 : 0,
          backgroundColor: focused ? '#00C2E8' : 'transparent',
          top: focused ? -15 : 0,
          elevation: focused ? 5 : 0,
        }}
      >
        <Ionicons 
           name={focused ? "person" : "person-outline"} 
           size={focused ? 28 : size} 
           color={focused ? "#fff" : color} 
        />
      </View>
    ),
  }}
/>

    </Tabs>
  );
}