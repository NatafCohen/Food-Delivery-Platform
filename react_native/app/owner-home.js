import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
    Platform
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
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useRouter, useFocusEffect , Stack} from 'expo-router';
import { OwnerHomePageStyles } from '../styles/OwnerHomePageStyles';
import ThemeToggleButton from '../components/ThemeToggleButton';

// Manages the dashboard for restaurant owners, displaying their owned restaurants and providing tools to add or delete them.
export default function OwnerHomePage() {
    const { logout , user } = useAuth();
    const router = useRouter();
    const { colors } = useTheme();
    const styles = OwnerHomePageStyles(colors);
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [newRestaurant, setNewRestaurant] = useState(DEFAULT_NEW_RESTAURANT);
    const [tempProduct, setTempProduct] = useState(DEFAULT_TEMP_PRODUCT);
    const [locationErrors, setLocationErrors] = useState({});
    const [formError, setFormError] = useState('');
    const [error, setError] = useState('');

    // Fetches all restaurants and filters them to display only those owned by the current user.
    const fetchOwnerRestaurants = useCallback(async () => {
        try {
            setLoading(true);

            const token = await AsyncStorage.getItem('token');
            const ownerId = await AsyncStorage.getItem('userId');

            if (!token || !ownerId) {
                throw new Error('Missing auth data');
            }

            // Verify session before fetching
            await AuthenticatedFetch(
                `/api/owners/${ownerId}?t=${Date.now()}`,
                token
            );

            const resRestaurants = await AuthenticatedFetch(
                `/api/restaurants?t=${Date.now()}`,
                token
            );

            const allRestaurants = await resRestaurants.json();
            // Filter results on the client side based on owner ID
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

    // Ensures the data is refreshed every time the owner navigates back to this screen.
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

    // Triggers a confirmation dialog and deletes the selected restaurant via API.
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
    // Handles user logout by clearing auth context and redirecting to the login screen.
    const handleLogout = async () => {
        const doLogout = async () => {
            if (logout) await logout();
            router.replace('/');
        };

        if (Platform.OS === 'web') {
            if (window.confirm('Are you sure you want to log out?')) {
                await doLogout();
            }
        } else {
            Alert.alert('Log Out', 'Are you sure?', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Log Out', style: 'destructive', onPress: doLogout },
            ]);
        }
    };
    // Validates the new restaurant form and sends a POST request to the server, followed by product uploads.
    const handleAddRestaurant = async () => {
        setFormError('');

        const token = await AsyncStorage.getItem('token');

        if (isFormInvalid(newRestaurant, locationErrors)) {
            if (
                locationErrors.lat ||
                locationErrors.lng ||
                !newRestaurant.lat ||
                !newRestaurant.lng
            ) {
                setFormError('Please fix location errors before saving.');
            } else {
                setFormError('All fields, including at least one category, are required.');
            }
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
            // Extract the new ID from the response header to link products
            const locationHeader = response.headers.get('location') || response.headers.get('Location');
            const restaurantId = locationHeader?.split('/').pop();

            if (!restaurantId) {
                console.error("Could not find Location header to extract restaurant ID");
            }
            // Upload associated products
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
            <Stack.Screen 
                options={{ 
                    headerBackTitle: 'Back'}} 
            />
            {/* Header section with welcome text and theme toggle */}
            <View style={styles.header}>
    <View>
        <Text style={styles.h2}>Management</Text>
        <Text style={styles.muted}>
            Welcome back! Manage your business here.
        </Text>
    </View>

    <ThemeToggleButton />
</View>
{/* Action bar for adding restaurants and logging out */}
<View style={{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
}}>
    <TouchableOpacity
        style={[
            styles.primaryBtn,
            showForm && { backgroundColor: '#6c757d' }
        ]}
        onPress={() => setShowForm(!showForm)}
    >
        <Text style={styles.btnText}>
            {showForm ? 'Cancel' : 'Add New Restaurant'}
        </Text>
    </TouchableOpacity>

    <TouchableOpacity
    style={styles.logoutButton}
    onPress={handleLogout}
>
    <Text style={styles.logoutbtnText}>
        Log Out
    </Text>
</TouchableOpacity>
</View>

            {error ? <Text style={styles.error}>{error}</Text> : null}
            {/* Form conditionally rendered when "Add New Restaurant" is clicked */}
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
            {/* Displays a list of cards for each managed restaurant */}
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