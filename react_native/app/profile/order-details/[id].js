import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { AuthenticatedFetch } from '../../../context/AuthenticatedFetch';
import { OrderDetailsStyles as styles } from '../../../styles/OrderDetailsStyles';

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