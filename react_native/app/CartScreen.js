import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useCartContext } from '../context/CartContext';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';
import { useRouter } from 'expo-router';

export default function CartScreen() {
    const { user } = useAuth();
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const { cart, removeFromCart, addToCart, updateItemNote, clearCart, restaurantId } = useCartContext();
    
    const activeAddress = user?.addresses?.find(addr => addr.isActive);
    const initialAddressId = activeAddress?.id || user?.addresses?.[0]?.id || '';
    const [selectedAddressId, setSelectedAddressId] = useState(initialAddressId);

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleCheckout = async () => {
        if (!user) {
            navigation.navigate('login');
            return;
        }

        if (!selectedAddressId) {
            Alert.alert("Missing Address", "Please select a delivery address.");
            return;
        }

        setIsSubmitting(true);
        const products = cart.flatMap(item => Array(item.quantity).fill(item.id));
        const currentDateTime = new Date().toISOString();

        try {
            const response = await AuthenticatedFetch('/api/orders', {
                method: 'POST',
                body: JSON.stringify({
                    restaurantId,
                    products,
                    addressId: selectedAddressId,
                    createdAt: currentDateTime
                })
            });

            if (!response.ok) {
                if (response.status === 403 || response.status === 400) {
                    throw new Error('This restaurant is currently closed.');
                }
                throw new Error('Failed to place order');
            }

            clearCart();
            router.replace('/OrderSuccess'); 
        } catch (err) {
            console.error('Checkout error:', err);
            Alert.alert("Error", err.message || "Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (cart.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyEmoji}>🛒</Text>
                <Text style={styles.emptyText}>Your cart is empty</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.sectionTitle}>Your Order</Text>
                
                <View style={styles.itemsContainer}>
                    {cart.map((item, index) => (
                        <View key={`${item.id}-${index}`} style={styles.itemRow}>
                            <View style={styles.itemDetails}>
                                <Text style={styles.itemName}>{item.name}</Text>
                                <Text style={styles.itemPrice}>₪{item.price * item.quantity}</Text>
                                
                                <TextInput
                                    style={styles.noteInput}
                                    placeholder="Add a note..."
                                    value={item.note || ''}
                                    onChangeText={(text) => updateItemNote(item.id, item.note || '', text)}
                                />
                            </View>

                            <View style={styles.quantityControls}>
                                <TouchableOpacity 
                                    style={styles.qtyBtn} 
                                    onPress={() => removeFromCart(item.id, item.note || '')}
                                >
                                    <Text style={[styles.qtyText, { color: '#FF3254' }]}>−</Text>
                                </TouchableOpacity>
                                <Text style={styles.qtyAmount}>{item.quantity}</Text>
                                <TouchableOpacity 
                                    style={styles.qtyBtn} 
                                    onPress={() => addToCart(item, item.note || '')}
                                >
                                    <Text style={[styles.qtyText, { color: '#00c2e8' }]}>+</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </View>

                <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Delivery Details</Text>
                {user?.addresses?.length > 0 ? (
                    user.addresses.map((addr) => (
                        <TouchableOpacity
                            key={addr.id}
                            style={[
                                styles.addressCard,
                                selectedAddressId === addr.id && styles.addressCardSelected
                            ]}
                            onPress={() => setSelectedAddressId(addr.id)}
                        >
                            <Text style={styles.addressLabel}>
                                {addr.label === 'Work' ? '💼' : addr.label === 'Home' ? '🏠' : '📍'} {addr.label}
                            </Text>
                            <Text style={styles.addressText}>{addr.address}</Text>
                        </TouchableOpacity>
                    ))
                ) : (
                    <Text style={styles.errorText}>No addresses found. Add one in your profile.</Text>
                )}
            </ScrollView>

            <View style={styles.footer}>
                <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Total to pay:</Text>
                    <Text style={styles.totalAmount}>₪{total}</Text>
                </View>
                <TouchableOpacity 
                    style={[styles.checkoutBtn, isSubmitting && styles.checkoutBtnDisabled]} 
                    onPress={handleCheckout}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.checkoutBtnText}>Confirm & Pay</Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa' },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    emptyEmoji: { fontSize: 60, marginBottom: 10 },
    emptyText: { fontSize: 18, color: '#666', fontWeight: 'bold' },
    scrollContent: { padding: 20, paddingBottom: 100 },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 15 },
    itemsContainer: { backgroundColor: '#fff', borderRadius: 15, padding: 15, elevation: 2 },
    itemRow: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#eee', paddingVertical: 15 },
    itemDetails: { flex: 1, marginRight: 15 },
    itemName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
    itemPrice: { fontSize: 15, color: '#555', marginTop: 4 },
    noteInput: { backgroundColor: '#f5f5f5', borderRadius: 8, padding: 8, marginTop: 8, fontSize: 13 },
    quantityControls: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f0f0', borderRadius: 20, height: 40, paddingHorizontal: 5 },
    qtyBtn: { width: 30, height: 30, justifyContent: 'center', alignItems: 'center' },
    qtyText: { fontSize: 20, fontWeight: 'bold' },
    qtyAmount: { fontSize: 16, fontWeight: 'bold', marginHorizontal: 10 },
    addressCard: { backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#ddd' },
    addressCardSelected: { borderColor: '#00c2e8', backgroundColor: '#eaf4f7' },
    addressLabel: { fontWeight: 'bold', fontSize: 15, marginBottom: 4 },
    addressText: { color: '#666', fontSize: 13 },
    errorText: { color: '#FF3254', fontSize: 14 },
    footer: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: '#fff', padding: 20, elevation: 10, borderTopWidth: 1, borderTopColor: '#eee' },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
    totalLabel: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    totalAmount: { fontSize: 20, fontWeight: 'bold', color: '#00c2e8' },
    checkoutBtn: { backgroundColor: '#00c2e8', paddingVertical: 15, borderRadius: 30, alignItems: 'center' },
    checkoutBtnDisabled: { backgroundColor: '#a0dbe8' },
    checkoutBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});