import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext(null);
// Helper function to check if two cart items are the same based on productId and note
const isSameItem = (item, productId, note) => item.id === productId && (item.note || "") === note;

// Helper function to update the quantity of an item in the cart
const updateItemQuantity = (cart, productId, amount) =>
  cart.map(item =>
    item.id === productId
      ? { ...item, quantity: item.quantity + amount }
      : item
  );


export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [restaurantId, setRestaurantId] = useState(null);
    const [isLoaded, setIsLoaded] = useState(false);
    // Load cart and restaurantId from AsyncStorage
    useEffect(() => {
        const loadCart = async () => {
            try {
                const savedCart = await AsyncStorage.getItem('user_cart');
                const savedRestaurantId = await AsyncStorage.getItem('cart_restaurant_id');
                
                if (savedCart) setCart(JSON.parse(savedCart));
                if (savedRestaurantId) setRestaurantId(savedRestaurantId);
            } catch (error) {
                console.error("Error loading cart from local storage:", error);
            } finally {
                setIsLoaded(true);
            }
        };
        loadCart();
    }, []);
    // Save cart and restaurantId to AsyncStorage whenever they change
    useEffect(() => {
        const saveCart = async () => {
            // Only save if the initial load has completed
            if (!isLoaded) return;
            try {
                await AsyncStorage.setItem('user_cart', JSON.stringify(cart));
                if (restaurantId) {
                    await AsyncStorage.setItem('cart_restaurant_id', restaurantId);
                } else {
                    await AsyncStorage.removeItem('cart_restaurant_id');
                }
            } catch (error) {
                console.error("Error saving cart to local storage:", error);
            }
        };
        saveCart();
    }, [cart, restaurantId, isLoaded]);
    // Function to add a product to the cart, or increase its quantity if it already exists
    const addToCart = (product, newRestaurantId, note = "") => {
        setRestaurantId(newRestaurantId);

        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);

        if (existingItem) {
        return prevCart.map(item =>
            item.id === product.id
            ? { ...item, quantity: item.quantity + 1, note }
            : item
        );
        }

        return [...prevCart, { ...product, quantity: 1, note }];
    });
    };
    // Function to remove a product from the cart, or decrease its quantity if it's greater than 1
    const removeFromCart = (productId) => {
        setCart(prev =>
            prev
            .map(item =>
                item.id === productId
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
            .filter(item => item.quantity > 0)
        );
    };
    // Function to update the note for a specific item in the cart
    const updateItemNote = (productId, currentNote, newNote) => {
        setCart(prevCart => prevCart.map(item => 
            isSameItem(item, productId, currentNote)
                ? { ...item, note: newNote }
                : item
        ));
    };
    // Function to clear the entire cart and reset the restaurantId
    const clearCart = () => {
        setCart([]);
        setRestaurantId(null);
    };

    return (
        // Provide the cart context to child components
        <CartContext.Provider value={{ cart, restaurantId, addToCart, removeFromCart, updateItemNote, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = () => useContext(CartContext);