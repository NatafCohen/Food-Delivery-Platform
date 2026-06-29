import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
    StyleSheet
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../apiConfig';
import RestaurantCard from '../components/ownerRestaurantCard';
import OwnerHomePageForm from '../components/OwnerHomePageForm';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';
import {
    DEFAULT_NEW_RESTAURANT,
    DEFAULT_TEMP_PRODUCT,
    buildRestaurantBody,
    isFormInvalid
} from '../utils/ownerHomeHelpers';

import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useRouter, useFocusEffect } from 'expo-router';

export default function OwnerHomePage() {
    const { logout } = useAuth();
    const router = useRouter();

    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [newRestaurant, setNewRestaurant] = useState(DEFAULT_NEW_RESTAURANT);
    const [tempProduct, setTempProduct] = useState(DEFAULT_TEMP_PRODUCT);
    const [locationErrors, setLocationErrors] = useState({});
    const [formError, setFormError] = useState('');
    const [error, setError] = useState('');

    const fetchOwnerRestaurants = useCallback(async () => {
        try {
            setLoading(true);

            const token = await AsyncStorage.getItem('token');
            const ownerId = await AsyncStorage.getItem('userId');

            if (!token || !ownerId) {
                throw new Error('Missing auth data');
            }

            await AuthenticatedFetch(
                `/api/owners/${ownerId}?t=${Date.now()}`,
                token
            );

            const resRestaurants = await AuthenticatedFetch(
                `/api/restaurants?t=${Date.now()}`,
                token
            );

            const allRestaurants = await resRestaurants.json();

            const filtered = allRestaurants.filter(
                r => String(r.owner) === String(ownerId)
            );

            setRestaurants(filtered);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    
    useFocusEffect(
        useCallback(() => {
            const checkAuth = async () => {
                const token = await AsyncStorage.getItem('token');
                if (!token) {
                    router.replace('/');
                } else {
                    fetchOwnerRestaurants();
                }
            };

            checkAuth();
        }, [fetchOwnerRestaurants])
    );

    const handleDeleteRestaurant = async (id) => {
        Alert.alert(
            "Delete",
            "Are you sure? This will remove the restaurant and all its products.",
            [
                { text: "Cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        const token = await AsyncStorage.getItem('token');

                        const res = await AuthenticatedFetch(
                            `/api/restaurants/${id}`,
                            token,
                            { method: 'DELETE' }
                        );

                        if (res.ok) {
                            fetchOwnerRestaurants();
                        } else {
                            Alert.alert("Error", "Failed to delete restaurant.");
                        }
                    }
                }
            ]
        );
    };

    const handleLogout = async () => {
        Alert.alert('Log Out', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Log Out',
                style: 'destructive',
                onPress: async () => {
                    await logout();
                    router.replace('/');
                },
            },
        ]);
    };

    const handleAddRestaurant = async () => {
        setFormError('');

        const token = await AsyncStorage.getItem('token');

        if (isFormInvalid(newRestaurant, locationErrors)) {
            setFormError('Please fix all fields before saving.');
            return;
        }

        try {
            const response = await AuthenticatedFetch(
                `/api/restaurants`,
                token,
                {
                    method: 'POST',
                    body: JSON.stringify(buildRestaurantBody(newRestaurant))
                }
            );

            if (response.status !== 201) {
                throw new Error('Failed to create restaurant.');
            }

            const locationHeader = response.headers.get('Location');
            const restaurantId = locationHeader?.split('/').pop();

            for (const product of newRestaurant.products) {
                await AuthenticatedFetch(
                    `/api/restaurants/${restaurantId}/products`,
                    token,
                    {
                        method: 'POST',
                        body: JSON.stringify(product)
                    }
                );
            }

            setNewRestaurant(DEFAULT_NEW_RESTAURANT);
            setTempProduct(DEFAULT_TEMP_PRODUCT);
            setShowForm(false);

            await fetchOwnerRestaurants();

            Alert.alert("Success", "Restaurant created successfully!");

        } catch (err) {
            setFormError(err.message);
        }
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#00c2e8" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>

            <View style={styles.header}>
                <View>
                    <Text style={styles.h2}>Management</Text>
                    <Text style={styles.muted}>Welcome back!</Text>
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <TouchableOpacity
                        style={[
                            styles.primaryBtn,
                            showForm && { backgroundColor: '#6c757d' }
                        ]}
                        onPress={() => setShowForm(!showForm)}
                    >
                        <Text style={styles.btnText}>
                            {showForm ? 'Cancel' : 'Add New'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                        <Ionicons name="log-out-outline" size={24} color="#ff4d4d" />
                    </TouchableOpacity>
                </View>
            </View>

            {error ? <Text style={styles.error}>{error}</Text> : null}

            {showForm && (
                <OwnerHomePageForm
                    formError={formError}
                    restaurant={newRestaurant}
                    setRestaurant={setNewRestaurant}
                    tempProduct={tempProduct}
                    setTempProduct={setTempProduct}
                    locationErrors={locationErrors}
                    setLocationErrors={setLocationErrors}
                    onSubmit={handleAddRestaurant}
                />
            )}

            <Text style={styles.h4}>
                Your Managed Restaurants ({restaurants.length})
            </Text>

            {restaurants.map((restaurant) => (
                <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    onDelete={() => handleDeleteRestaurant(restaurant.id)}
                />
            ))}

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
        alignItems: 'center'
    },
    h2: { fontSize: 24, fontWeight: 'bold' },
    h4: { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
    muted: { color: '#666' },
    primaryBtn: {
        backgroundColor: '#00c2e8',
        padding: 12,
        borderRadius: 8
    },
    btnText: { color: '#fff', fontWeight: 'bold' },
    logoutButton: {
        padding: 8,
        backgroundColor: '#fff',
        borderRadius: 20,
        elevation: 2
    },
    error: { color: 'red', textAlign: 'center', marginBottom: 10 }
});