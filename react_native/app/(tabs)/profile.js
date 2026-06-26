import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; 
import PersonalInfoTab from '../../components/PersonalInfoTab';

export default function ProfileScreen() {
    const { user, setUser } = useAuth();
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const router = useRouter();

    const fetchInitialData = useCallback(async () => {
    if (!user?.id) return;
    try {
        setLoading(true);
        const userRes = await AuthenticatedFetch(`/api/users/${user.id}`);
        
        if (!userRes.ok) {
            console.error("Server responded with:", userRes.status);
            throw new Error("Failed to load profile data");
        }
        
        const userDetails = await userRes.json();
        setUserData(userDetails);
        setUser(prevUser => ({ ...prevUser, ...userDetails }));
    } catch (err) {
        setError(err.message);
        console.error("Profile fetch error:", err);
    } finally {
        setLoading(false);
    }
}, [user?.id, setUser]);

useEffect(() => {
    if (user && user.id) {
        fetchInitialData();
    }
}, [user?.id, fetchInitialData]);

    if (error) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>{error}</Text>
            </View>
        );
    }
    if (!user) {
        return (
            <View style={styles.centerContainer}>
                <Text style={{ fontSize: 18, marginBottom: 20 }}>You are not logged in!</Text>
                <TouchableOpacity style={styles.menuButton} onPress={() => router.push('/login')}>
                    <Text style={{ color: '#00C2E8', fontWeight: 'bold' }}>Go to Login Page</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const MenuButton = ({ icon, title, onPress }) => (
        <TouchableOpacity style={styles.menuButton} onPress={onPress}>
            <View style={styles.menuLeft}>
                <Ionicons name={icon} size={24} color="#00C2E8" />
                <Text style={styles.menuTitle}>{title}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>
    );

    return (
        <ScrollView style={styles.container}>
            <View style={styles.profileHeader}>
                <Image 
                    source={userData?.image ? { uri: userData.image } : require('../../assets/images/defaultUser.png')} 
                    style={styles.avatar} 
                />
                <Text style={styles.displayName}>{userData?.displayName}</Text>
                <Text style={styles.username}>@{userData?.name}</Text>
            </View>

            <View style={styles.menuContainer}>
                <MenuButton 
                    icon="person-outline" 
                    title="Personal Info" 
                    onPress={() => router.push('/profile/personal-info')} 
                />
                <MenuButton 
                    icon="location-outline" 
                    title="My Addresses" 
                    onPress={() => router.push('/profile/addresses')} 
                />
                <MenuButton 
                    icon="receipt-outline" 
                    title="Order History" 
                    onPress={() => router.push('/profile/order-history')} 
                />
                <MenuButton 
                    icon="shield-checkmark-outline" 
                    title="Security" 
                    onPress={() => router.push('/profile/security')} 
                />
                <MenuButton 
                    icon="heart-outline" 
                    title="Favorites" 
                    onPress={() => router.push('/profile/favorites')} 
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f8f8',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        color: '#555',
    },
    errorText: {
        color: 'red',
        fontSize: 16,
    },
    profileHeader: {
        alignItems: 'center',
        paddingVertical: 40,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: '#00C2E8',
        marginBottom: 15,
    },
    displayName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
    },
    username: {
        fontSize: 16,
        color: '#777',
        marginTop: 4,
    },
    menuContainer: {
        marginTop: 20,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#eee',
    },
    menuButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuTitle: {
        fontSize: 16,
        marginLeft: 15,
        color: '#333',
        fontWeight: '500',
    }
});