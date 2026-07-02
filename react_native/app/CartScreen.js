import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert, Platform } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useCartContext } from '../context/CartContext';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';
import { useRouter , Stack} from 'expo-router';
import { CartScreenStyles } from '../styles/CartScreenStyles';
import { useTheme } from '../context/ThemeContext';

// Manages the user's shopping cart, displays selected items, allows editing, and handles the checkout process.
export default function CartScreen() {
    const { colors } = useTheme();
    const styles = CartScreenStyles(colors);
    const { user, token } = useAuth();
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const { cart, removeFromCart, addToCart, updateItemNote, clearCart, restaurantId } = useCartContext();
    // Initialize the default selected address based on the user's active address or their first available address
    const activeAddress = user?.addresses?.find(addr => addr.isActive);
    const initialAddressId = activeAddress?.id || user?.addresses?.[0]?.id || '';
    const [selectedAddressId, setSelectedAddressId] = useState(initialAddressId);

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    // Handles the order submission, validates the address, and communicates with the backend
    const handleCheckout = async () => {
     if (!user) {
         router.push('/login');
         return;
     }

     if (!selectedAddressId) {
         Platform.OS === 'web' 
             ? window.alert("Please select a delivery address.") 
             : Alert.alert("Missing Address", "Please select a delivery address.");
         return;
     }

   setIsSubmitting(true);
    // Flatten the cart items for the backend API structure
    const products = [];
    cart.forEach(item => {
        for (let i = 0; i < item.quantity; i++) {
            products.push(item.id);
        }
    });

    const currentDateTime = new Date().toISOString();

    try {
        const response = await AuthenticatedFetch('/api/orders', token, {
            method: 'POST',
            body: JSON.stringify({
                restaurantId,
                products,
                addressId: selectedAddressId,
                createdAt: currentDateTime
            })
        });

        // Handle specific error responses from the backend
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
         Platform.OS === 'web' 
             ? window.alert(err.message || "Something went wrong. Please try again.") 
             : Alert.alert("Error", err.message || "Something went wrong. Please try again.");
     } finally {
         setIsSubmitting(false);
     }
 };
    // If the cart is empty, display a message indicating that there are no items to show
    if (cart.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyEmoji}>🛒</Text>
                <Text style={styles.emptyText}>Your cart is empty</Text>
            </View>
        );
    }

    return (
        <>
        {/* Header configuration to display Cart title without back-button text */}
        <Stack.Screen options={{  title: 'Cart Screen',  headerBackTitle: 'Back', }} />
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.sectionTitle}>Your Order</Text>
                {/* List of items currently in the cart with quantity controls and notes */}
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
                            {/* Delivery address selection section */}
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
                    {/* Delivery address selection section */}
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
                {/* Footer showing total order cost and the checkout confirmation button */}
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
        </>
    );
}