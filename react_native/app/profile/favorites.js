import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { useFavorites } from '../../hooks/useFavorites';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import { useAuth } from '../../context/AuthContext';
import MenuScreen from '../../components/MenuScreen';

export default function FavoritesScreen() {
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

    if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00C2E8" /></View>;

    return (
        <View style={styles.container}>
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
                            <Image source={{ uri: item?.image }} style={styles.image} />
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

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f8f8f8' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#333' },
    emptyText: { textAlign: 'center', color: '#777', marginTop: 50 },
    card: { backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 12, flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 },
    image: { width: 60, height: 60, borderRadius: 8, marginRight: 15 },
    info: { flex: 1 },
    name: { fontSize: 16, fontWeight: 'bold' },
    address: { fontSize: 12, color: '#666', marginTop: 4 },
    star: { fontSize: 18 }
});