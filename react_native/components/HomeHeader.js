import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, Pressable, Image } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { API_URL } from '../apiConfig';
import { useTheme } from '../context/ThemeContext';
import { homeHeaderStyles } from '../styles/homeHeaderStyles';
import { StatusBar } from 'react-native'; 
import ThemeToggleButton from '../components/ThemeToggleButton';

export default function HomeHeader({ searchQuery, setSearchQuery }) {
  const { colors } = useTheme();
  const styles = homeHeaderStyles(colors);
  const { user, switchActiveAddress } = useAuth();
  const router = useRouter();
  const activeAddress = user?.addresses?.find(addr => addr.isActive);
  
  const [isModalVisible, setModalVisible] = useState(false);

  const handleSelectAddress = (id) => {
    switchActiveAddress(id);
    setModalVisible(false);
  };

  const imageMapping = {
    '/images/defaultUser.png': require('../assets/images/defaultUser.png'),
    };

    const fallbackImage = require('../assets/images/defaultUser.png');



  return (
    <SafeAreaView style={styles.headerContainer}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent={true} />
      <View style={styles.topRow}>
        
        <View style={styles.addressContainer}>
          {user ? (
            <>
              <View style={styles.iconCircle}>
                 <Text>📍</Text>
              </View>
              <TouchableOpacity style={styles.addressTouchArea} onPress={() => setModalVisible(true)}>
                <Text style={styles.deliveryText}>DELIVERY TO</Text>
                <Text style={styles.addressText}>
                  {activeAddress ? activeAddress.label : "Select Address"} ▾
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <Text style={{ color: '#FFF', fontSize: 20, fontWeight: 'bold' }}>
              Welcome! 👋
            </Text>
          )}
        </View>
        {user ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <ThemeToggleButton /> 
            <TouchableOpacity onPress={() => router.push('/profile')}>
              <Image
                          source={!user.image
                                          ? fallbackImage
                                          : user.image.startsWith('data:')
                                              ? { uri: user.image }
                                              : imageMapping[user.image] || fallbackImage}
                            style={styles.avatar} />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.loginBtn} onPress={() => router.push('/login')}>
              <Text style={styles.loginBtnText}>Log In</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for Restaurants, cuisines, or dishes..."
          placeholderTextColor="#8E8E93"
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
        />
      </View>

      {user && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={isModalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
            <View style={styles.bottomSheet}>
              <View style={styles.dragHandle} />
              <Text style={styles.sheetTitle}>Your Addresses</Text>
              
              {user?.addresses?.map((addr) => (
                <TouchableOpacity 
                  key={addr.id} 
                  style={[
                    styles.addressItem, 
                    addr.isActive && styles.activeAddressItem
                  ]}
                  onPress={() => handleSelectAddress(addr.id)}
                >
                  <Text style={styles.addressItemIcon}>{addr.isHome ? '🏡' : '📍'}</Text>
                  <View style={styles.addressItemText}>
                    <Text style={styles.addressItemLabel}>{addr.label}</Text>
                    <Text style={styles.addressItemDetail} numberOfLines={1}>
                      {addr.address}
                    </Text>
                  </View>
                  {addr.isActive && <Text style={styles.checkIcon}>✓</Text>}
                </TouchableOpacity>
              ))}
            </View>
          </Pressable>
        </Modal>
      )}
    </SafeAreaView>
  );
}