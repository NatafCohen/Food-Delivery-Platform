import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import {Stack, useLocalSearchParams } from 'expo-router';
import { AuthenticatedFetch } from '../../../context/AuthenticatedFetch';
import { OrderDetailsStyles } from '../../../styles/OrderDetailsStyles';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
// Displays the detailed view of a specific order, including the items purchased and the total price.
export default function OrderDetailsScreen() {
    const { colors } = useTheme();
    const styles = OrderDetailsStyles(colors);
    const { id } = useLocalSearchParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const { token } = useAuth();
// Fetches the order details and the associated restaurant's menu to build the final receipt.
    useEffect(() => {
        if (!token || !id) return;

        const fetchOrderDetails = async () => {
            try {
                setLoading(true);
                const response = await AuthenticatedFetch(`/api/orders/${id}`, token);
                if (!response.ok) throw new Error("Failed to fetch order");
                const orderData = await response.json();
                // Fetching the restaurant details and its menu simultaneously to save time
                const [restRes, menuRes] = await Promise.all([
                    AuthenticatedFetch(`/api/restaurants/${orderData.restaurantId}`, token),
                    AuthenticatedFetch(`/api/restaurants/${orderData.restaurantId}/products`, token)
                ]);

                const restaurant = await restRes.json();
                const menu = await menuRes.json();
                // The API returns an array of product IDs. This counts how many times each ID appears to get the quantity.
                const productCounts = {};
                orderData.products.forEach(prodId => {
                    productCounts[prodId] = (productCounts[prodId] || 0) + 1;
                });
                // Matches the ordered product IDs with the actual menu items to get names and prices
                const enrichedProducts = Object.keys(productCounts).map(prodId => {
                    const item = menu.find(p => p.id === prodId || p._id === prodId);
                    if (!item) return null;
                    
                    return {
                        ...item,
                        quantity: productCounts[prodId]
                    };
                }).filter(item => item);

                const total = enrichedProducts.reduce((sum, item) => {
                    const price = Number(item.price) || 0;
                    return sum + (price * item.quantity);
                }, 0);
                setOrder({
                    ...orderData,
                    fetchedRestaurantName: restaurant.name,
                    enrichedProducts: enrichedProducts,
                    calculatedTotal: total
                });

            } catch (err) {
                console.error("Error loading order:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrderDetails();
    }, [id, token]);
    if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#00C2E8" /></View>;
    if (!order) return <View style={styles.center}><Text>Order not found.</Text></View>;

    return (
        <ScrollView style={styles.container}>
            {/* Configures the navigation header specifically for the Order Details screen */}
            <Stack.Screen 
                options={{ 
                    title: 'Order Details',
                    headerBackTitle: 'Back',
                }} 
            />
            <Text style={styles.header}>Order Details</Text>
            <View style={styles.card}>
                <Text style={styles.restaurantName}>{order.fetchedRestaurantName || 'Restaurant'}</Text>
                <Text style={styles.status}>Status: {order.status}</Text>
                <View style={styles.divider} />
                <Text style={styles.sectionTitle}>Items Ordered</Text>
                {/* Iterates over the enriched products to display the quantity, name, and total price per item */}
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