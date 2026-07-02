import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import { useAuth } from '../../context/AuthContext';
import {Stack, useRouter } from 'expo-router';
import { OrderHistoryStyles } from '../../styles/OrderHistoryStyles';
import { useTheme } from '../../context/ThemeContext';

export default function OrderHistoryScreen() {
    const { colors } = useTheme();
    const styles = OrderHistoryStyles(colors);
    const { token } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const router = useRouter();

    const enrichOrders = async (rawOrders, allRestsList) => {
        const menusCache = {};
        const enriched = await Promise.all(rawOrders.map(async (order) => {
            let total = 0;
            const populatedProducts = [];
            const productCounts = {};
            const productsArray = order.products || [];
            
            productsArray.forEach(id => {
                const prodId = typeof id === 'object' ? (id.id || id._id) : id;
                if (prodId) productCounts[prodId] = (productCounts[prodId] || 0) + 1;
            });
            
            const restId = order.restaurantId || order.restaurant;
            let rName = 'Unknown Restaurant';
            if (allRestsList?.length > 0 && restId) {
                const found = allRestsList.find(r => String(r.id) === String(restId) || String(r._id) === String(restId));
                if (found) rName = found.name;
            }
            
            if (restId) {
                if (!menusCache[restId]) {
                    try {
                        const menuRes = await AuthenticatedFetch(`/api/restaurants/${restId}/products`, token);
                        if (menuRes.ok) menusCache[restId] = await menuRes.json();
                        else menusCache[restId] = [];
                    } catch (e) { menusCache[restId] = []; }
                }
                const menu = menusCache[restId];
                for (const [productId, quantity] of Object.entries(productCounts)) {
                    const productData = menu.find(p => String(p.id) === String(productId) || String(p._id) === String(productId));
                    if (productData) {
                        populatedProducts.push({ ...productData, quantity });
                        total += (productData.price * quantity);
                    } else {
                        populatedProducts.push({ name: `Item ID: ${String(productId).slice(0,4)}...`, price: 0, quantity });
                    }
                }
            }
            return { ...order, enrichedProducts: populatedProducts, calculatedTotal: total, fetchedRestaurantName: rName };
        }));
        
        enriched.reverse();
        setOrders(enriched);
    };

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                let allRests = [];
                const restsRes = await AuthenticatedFetch('/api/restaurants', token);
                if (restsRes.ok) allRests = await restsRes.json();

                const response = await AuthenticatedFetch('/api/orders', token);
                if (!response.ok) throw new Error('Failed to fetch orders');
                const rawOrders = await response.json();
                
                await enrichOrders(rawOrders, allRests);
            } catch (err) {
                setError('Could not load your orders.');
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [token]);

    if (loading) return <View style={styles.centerContainer}><ActivityIndicator size="large" color="#00C2E8" /></View>;
    if (error) return <View style={styles.centerContainer}><Text style={styles.errorText}>{error}</Text></View>;

    return (
        <View style={styles.container}>
            <Stack.Screen 
                            options={{ 
                                title: 'Order History',
                                headerBackTitle: 'Back',
                            }} 
                        />
            <Text style={styles.title}>Order History</Text>
            {orders.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No orders yet.</Text>
                </View>
            ) : (
                <FlatList
                    data={orders}
                    keyExtractor={(item) => item.id || item._id}
                    renderItem={({ item }) => (
                        <TouchableOpacity 
                            style={styles.orderCard} 
                            onPress={() => router.push({ pathname: `/profile/order-details/${item.id || item._id}`, params: { data: JSON.stringify(item) } })}
                        >
                            <View>
                                <Text style={styles.restaurantName}>{item.fetchedRestaurantName || 'Restaurant'}</Text>
                                <Text style={styles.status}>{item.status}</Text>
                            </View>
                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={styles.price}>₪{item.calculatedTotal || 0}</Text>
                                <Text style={{ color: '#888', fontSize: 12 }}>Click for details ➔</Text>
                            </View>
                        </TouchableOpacity>
                    )}
                />
            )}
        </View>
    );
}