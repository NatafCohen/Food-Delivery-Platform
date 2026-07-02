import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useFavorites } from '../../hooks/useFavorites';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import { useAuth } from '../../context/AuthContext';
import MenuScreen from '../../components/MenuScreen';
import { FavoritesScreenStyles } from '../../styles/FavoritesScreenStyles';
import {Stack } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';

export default function FavoritesScreen() {
    const { colors } = useTheme();
    const styles = FavoritesScreenStyles(colors);
    const { user, token } = useAuth();
    const { favorites, toggleFavorite } = useFavorites();
    const [allRestaurants, setAllRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedRestaurant, setSelectedRestaurant] = useState(null);

    useEffect(() => {
        const fetchRestaurants = async () => {
            try {
                const response = await AuthenticatedFetch('/api/restaurants', token);
                if (response.ok) {
                    const data = await response.json();
                    setAllRestaurants(data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchRestaurants();
    }, [token]);

    const favoriteRestaurants = allRestaurants.filter(r => favorites.includes(r.id));

    const imageMapping = {
    '/images/defaultRestaurant.png': require('../../assets/images/defaultRestaurant.png'),
    };

    const fallbackImage = require('../../assets/images/defaultRestaurant.png');



    if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00C2E8" /></View>;

    return (
        <View style={styles.container}>
            <Stack.Screen options={{  title: 'My Favorites',  headerBackTitle: 'Back', }} />
            <Text style={styles.title}>Favorite Restaurants ⭐</Text>
            
            {favorites.length === 0 ? (
                <Text style={styles.emptyText}>You haven't added any favorite restaurants yet.</Text>
            ) : (
                <FlatList
                    data={favoriteRestaurants}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <TouchableOpacity 
                            style={styles.card} 
                            onPress={() => setSelectedRestaurant(item)}
                        >
                            <Image
                                source={
                            !item.image
                            ? fallbackImage
                            : item.image.startsWith('data:')
                                ? { uri: item.image }
                                : imageMapping[item.image] || fallbackImage
                        }  
                 style={styles.image} />
                            <View style={styles.info}>
                                <Text style={styles.name}>{item.name}</Text>
                                <Text style={styles.address}>📍 {item.address}</Text>
                            </View>
                            <Text style={styles.star}>⭐</Text>
                        </TouchableOpacity>
                    )}
                />
            )}

            <MenuScreen 
                visible={!!selectedRestaurant}
                restaurantId={selectedRestaurant ? selectedRestaurant.id : null} 
                isFavorite={selectedRestaurant ? favorites.includes(selectedRestaurant.id) : false}
                onToggleFavorite={() => {
                    if (selectedRestaurant) toggleFavorite(selectedRestaurant.id);
                }}
                onClose={() => setSelectedRestaurant(null)} 
            />
        </View>
    );
}