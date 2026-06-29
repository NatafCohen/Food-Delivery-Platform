import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, Pressable, Image } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { API_URL } from '../apiConfig';

import { StatusBar } from 'react-native'; 


export default function HomeHeader({ searchQuery, setSearchQuery }) {
  const { user, switchActiveAddress } = useAuth();
  const router = useRouter();
  const activeAddress = user?.addresses?.find(addr => addr.isActive);
  
  const [isModalVisible, setModalVisible] = useState(false);

  const handleSelectAddress = (id) => {
    switchActiveAddress(id);
    setModalVisible(false);
  };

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
          <TouchableOpacity onPress={() => router.push('/profile')}>
            {user.image ? (
              <Image source={{ uri: user?.image  }}   style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, { justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                 <Ionicons name="person" size={24} color="#FFF" />
              </View>
            )}
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.loginBtn} onPress={() => router.push('/login')}>
             <Text style={styles.loginBtnText}>Log In</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for Restaurants or cuisines..."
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

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#00C2E8',
    paddingHorizontal: 16,
    paddingBottom: 0,
    paddingTop: 0,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  addressTouchArea: {
    flex: 1,
  },
  deliveryText: {
    color: '#E6E6E6',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  addressText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  loginBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  loginBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  searchContainer: {
    backgroundColor: '#FFF',
    borderRadius: 50,
    paddingHorizontal: 16,
    height: 45,
    justifyContent: 'center',
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1C1C1E',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
  },
  dragHandle: {
    width: 40,
    height: 5,
    backgroundColor: '#E5E5EA',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 15,
  },
  sheetTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#8E8E93',
    textTransform: 'uppercase',
    marginBottom: 15,
  },
  addressItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  activeAddressItem: {
    backgroundColor: 'rgba(0, 163, 255, 0.08)',
    borderRadius: 10,
    paddingHorizontal: 10,
    borderBottomWidth: 0,
  },
  addressItemIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  addressItemText: {
    flex: 1,
  },
  addressItemLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  addressItemDetail: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  checkIcon: {
    fontSize: 20,
    color: '#00A3FF',
    fontWeight: 'bold',
  }
});