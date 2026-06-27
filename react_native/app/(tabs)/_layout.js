import React, { useContext } from 'react';
import { View } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; 
import { useAuth } from '../../context/AuthContext';
import { ThemeContext } from '../../context/ThemeContext';

export default function TabsLayout() {
  const { user } = useAuth();
  const { theme } = useContext(ThemeContext);

  const isOwner = user?.role === 'owner';
  const isGuest = !user; 

  const backgroundColor = theme === 'light' ? '#ffffff' : '#1C1C1E';
  const borderTopColor = theme === 'light' ? '#eeeeee' : '#333333';
  
  return (
    <Tabs
      screenOptions={{
        headerShown: false, 
        tabBarStyle: {
          backgroundColor: backgroundColor,
          borderTopColor: borderTopColor,
          elevation: 5, 
          shadowOpacity: 0.1, 
        },
        tabBarActiveTintColor: '#00C2E8',
        tabBarInactiveTintColor: '#8E8E93',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              top: -15,
              justifyContent: 'center',
              alignItems: 'center',
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: '#00C2E8',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 4,
              elevation: 5,
            }}>
              <Ionicons name="home" size={28} color="#fff" />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          tabBarLabel: 'Search',
          href: isGuest ? null : '/search',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="orders"
        options={{
          tabBarLabel: 'Orders',
          href: (isGuest || isOwner) ? null : '/orders',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="receipt-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          tabBarLabel: 'Profile',
          href: isGuest ? null : '/profile', 
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}