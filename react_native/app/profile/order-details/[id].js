import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { AuthenticatedFetch } from '../../../context/AuthenticatedFetch';

export default function OrderDetailsScreen() {
    const { id } = useLocalSearchParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrderDetails = async () => {
            try {
                const response = await AuthenticatedFetch(`/api/orders/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setOrder(data);
                }
            } catch (err) {
                console.error("Error loading order:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrderDetails();
    }, [id]);
    if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00C2E8" /></View>;
    if (!order) return <View style={styles.center}><Text>Order not found.</Text></View>;

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.header}>Order Details</Text>
            <View style={styles.card}>
                <Text style={styles.restaurantName}>{order.fetchedRestaurantName || 'Restaurant'}</Text>
                <Text style={styles.status}>Status: {order.status}</Text>
                <View style={styles.divider} />
                <Text style={styles.sectionTitle}>Items Ordered</Text>
                {order.enrichedProducts?.map((product, index) => (
                    <View key={index} style={styles.itemRow}>
                        <Text>{product.quantity}x {product.name}</Text>
                        <Text>₪{product.price * product.quantity}</Text>
                    </View>
                ))}
                <View style={styles.divider} />
                <Text style={styles.total}>Total: ₪{order.calculatedTotal || 0}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f8f8', padding: 20 },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    card: { backgroundColor: '#fff', padding: 20, borderRadius: 12 },
    restaurantName: { fontSize: 20, fontWeight: 'bold' },
    status: { color: '#666', marginBottom: 10 },
    divider: { height: 1, backgroundColor: '#eee', marginVertical: 15 },
    sectionTitle: { fontWeight: 'bold', marginBottom: 10 },
    itemRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
    total: { fontSize: 18, fontWeight: 'bold', textAlign: 'right', marginTop: 10 }
});