import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import { useRouter } from 'expo-router';

export default function OrderHistoryScreen() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const router = useRouter();

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                const response = await AuthenticatedFetch('/api/orders');
                if (!response.ok) throw new Error('Failed to fetch orders');
                const data = await response.json();
                setOrders(data);
            } catch (err) {
                setError('Could not load your orders.');
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);
    if (loading) return (
        <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#00C2E8" />
        </View>
    );
    if (error) return (
        <View style={styles.centerContainer}>
            <Text style={styles.errorText}>{error}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Order History</Text>
            {orders.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text>No orders yet.</Text>
                </View>
            ) : (
                <FlatList
                    data={orders}
                    keyExtractor={(item) => item.id || item._id}
                    renderItem={({ item }) => (
                        <TouchableOpacity 
                            style={styles.orderCard} 
                            onPress={() => router.push(`/profile/order-details/${item.id || item._id}`)}
                        >
                            <View>
                                <Text style={styles.restaurantName}>{item.fetchedRestaurantName || 'Restaurant'}</Text>
                                <Text style={styles.status}>Delivered</Text>
                            </View>
                            <Text style={styles.price}>₪{item.calculatedTotal || 0}</Text>
                        </TouchableOpacity>
                    )}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f8f8', padding: 20 },
    centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#333' },
    orderCard: { 
        backgroundColor: '#fff', padding: 20, borderRadius: 12, marginBottom: 15,
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2
    },
    restaurantName: { fontSize: 16, fontWeight: 'bold' },
    status: { color: 'green', fontSize: 12, marginTop: 4 },
    price: { fontSize: 16, fontWeight: 'bold' },
    errorText: { color: 'red' },
    emptyContainer: { alignItems: 'center', marginTop: 50 }
});