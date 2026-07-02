import { useState } from 'react';
// Helper function to check if two cart items are the same based on productId and note
const isSameItem = (item, productId, note) => item.id === productId && (item.note || "") === note;
// Helper function to update the quantity of an item in the cart
const updateItemQuantity = (cart, productId, note, amount) => {
    return cart.map(item => 
        isSameItem(item, productId, note) 
            ? { ...item, quantity: item.quantity + amount } 
            : item
    );
};
// Custom hook to manage cart state and provide functions to manipulate the cart
export function useCart() {
    const [cart, setCart] = useState([]);
    // Function to add a product to the cart, or increase its quantity if it already exists
    const addToCart = (product, note = "") => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => isSameItem(item, product.id, note));
            if (existingItem) {
                return updateItemQuantity(prevCart, product.id, note, 1);
            }
            return [...prevCart, { ...product, quantity: 1, note: note }];
        });
    };
    // Function to remove a product from the cart, or decrease its quantity if it's more than 1
    const removeFromCart = (productId, note = "") => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => isSameItem(item, productId, note));
            if (!existingItem) return prevCart;
            if (existingItem.quantity === 1) {
                return prevCart.filter(item => !isSameItem(item, productId, note));
            }
            return updateItemQuantity(prevCart, productId, note, -1);
        });
    };
    // Function to update the note for a specific item in the cart
    const updateItemNote = (productId, currentNote, newNote) => {
        setCart(prevCart => prevCart.map(item => 
            isSameItem(item, productId, currentNote)
                ? { ...item, note: newNote }
                : item
        ));
    };

    const clearCart = () => setCart([]);

    return { cart, addToCart, removeFromCart, updateItemNote, clearCart };
}