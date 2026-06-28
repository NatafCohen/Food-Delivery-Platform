import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext(null);

const isSameItem = (item, productId, note) => item.id === productId && (item.note || "") === note;

const updateItemQuantity = (cart, productId, note, amount) => {
    return cart.map(item => 
        isSameItem(item, productId, note) 
            ? { ...item, quantity: item.quantity + amount } 
            : item
    );
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [restaurantId, setRestaurantId] = useState(null);
    const [isLoaded, setIsLoaded] = useState(false);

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

    useEffect(() => {
        const saveCart = async () => {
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

    const addToCart = (product, newRestaurantId, note = "") => {
        if (restaurantId && restaurantId !== newRestaurantId) {
            setCart([{ ...product, quantity: 1, note }]);
            setRestaurantId(newRestaurantId);
            return;
        }

        setRestaurantId(newRestaurantId);
        setCart(prevCart => {
            const existingItem = prevCart.find(item => isSameItem(item, product.id, note));
            if (existingItem) {
                return updateItemQuantity(prevCart, product.id, note, 1);
            }
            return [...prevCart, { ...product, quantity: 1, note }];
        });
    };

    const removeFromCart = (productId, note = "") => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => isSameItem(item, productId, note));
            if (!existingItem) return prevCart;
            
            let updatedCart;
            if (existingItem.quantity === 1) {
                updatedCart = prevCart.filter(item => !isSameItem(item, productId, note));
            } else {
                updatedCart = updateItemQuantity(prevCart, productId, note, -1);
            }

            if (updatedCart.length === 0) setRestaurantId(null);
            
            return updatedCart;
        });
    };

    const updateItemNote = (productId, currentNote, newNote) => {
        setCart(prevCart => prevCart.map(item => 
            isSameItem(item, productId, currentNote)
                ? { ...item, note: newNote }
                : item
        ));
    };

    const clearCart = () => {
        setCart([]);
        setRestaurantId(null);
    };

    return (
        <CartContext.Provider value={{ cart, restaurantId, addToCart, removeFromCart, updateItemNote, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = () => useContext(CartContext);