import { useState } from 'react';

const isSameItem = (item, productId, note) => item.id === productId && (item.note || "") === note;

const updateItemQuantity = (cart, productId, note, amount) => {
    return cart.map(item => 
        isSameItem(item, productId, note) 
            ? { ...item, quantity: item.quantity + amount } 
            : item
    );
};

export function useCart() {
    const [cart, setCart] = useState([]);

    const addToCart = (product, note = "") => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => isSameItem(item, product.id, note));
            if (existingItem) {
                return updateItemQuantity(prevCart, product.id, note, 1);
            }
            return [...prevCart, { ...product, quantity: 1, note: note }];
        });
    };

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