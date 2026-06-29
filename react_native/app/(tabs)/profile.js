import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; 
import { profileStyles as styles } from '../../styles/profileStyles';

export default function ProfileScreen() {
    const { user, setUser, token, logout } = useAuth(); 
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const router = useRouter();

    const fetchInitialData = useCallback(async () => {
        if (!user?.id || !token) return; 
        try {
            setLoading(true);
            const userRes = await AuthenticatedFetch(`/api/users/${user.id}`, token);
            if (!userRes.ok) {
                const text = await userRes.text();
                console.log("Status:", userRes.status);
                console.log("Response:", text);

                throw new Error(`Failed to load profile data (${userRes.status})`);
            }
            
            const userDetails = await userRes.json();
            setUserData(userDetails);
            setUser(prevUser => ({ ...prevUser, ...userDetails }));
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [user?.id, token, setUser]);

    useEffect(() => {
        if (user?.id) fetchInitialData();
    }, [user?.id, fetchInitialData]);

    const handleLogout = () => {
        Alert.alert(
            "Log Out",
            "Are you sure you want to log out?",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Log Out", 
                    style: "destructive",
                    onPress: async () => {
                        if (logout) {
                            await logout();
                        } else {
                            setUser(null);
                        }
                        router.replace('/'); 
                    }
                }
            ]
        );
    };

    if (error) return <View style={styles.centerContainer}><Text style={styles.errorText}>{error}</Text></View>;
    if (!user) return (
        <View style={styles.centerContainer}>
            <Text style={{ fontSize: 18, marginBottom: 20 }}>You are not logged in!</Text>
            <TouchableOpacity style={styles.menuButton} onPress={() => router.push('/login')}>
                <Text style={{ color: '#00C2E8', fontWeight: 'bold' }}>Go to Login Page</Text>
            </TouchableOpacity>
        </View>
    );

    const MenuButton = ({ icon, title, onPress, isDestructive }) => (
        <TouchableOpacity style={styles.menuButton} onPress={onPress}>
            <View style={styles.menuLeft}>
                <Ionicons name={icon} size={24} color={isDestructive ? "#FF3254" : "#00C2E8"} />
                <Text style={[styles.menuTitle, isDestructive && { color: "#FF3254" }]}>{title}</Text>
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
                <MenuButton icon="person-outline" title="Personal Info" onPress={() => router.push('/profile/personalInfo')} />
                <MenuButton icon="location-outline" title="My Addresses" onPress={() => router.push('/profile/addresses')} />
                <MenuButton icon="receipt-outline" title="Order History" onPress={() => router.push('/profile/orderHistory')} />
                <MenuButton icon="shield-checkmark-outline" title="Security" onPress={() => router.push('/profile/security')} />
                <MenuButton icon="heart-outline" title="Favorites" onPress={() => router.push('/profile/favorites')} />
                
                <MenuButton icon="log-out-outline" title="Log Out" onPress={handleLogout} isDestructive={true} />
            </View>
        </ScrollView>
    );
}