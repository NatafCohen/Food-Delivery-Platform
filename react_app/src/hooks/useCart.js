import { useState, useEffect } from 'react';

// helper to check if an item is exactly the same as another.
const isSameItem = (item, productId, note) => {
    return item.id === productId && (item.note || "") === note;
};

// helper to safely increase or decrease the quantity of a specific item
const updateItemQuantity = (cart, productId, note, amount) => {
    return cart.map(item => 
        isSameItem(item, productId, note) 
            ? { ...item, quantity: item.quantity + amount } 
            : item
    );
};

export function useCart(restaurantId) {
    // set up the cart state. We check localStorage first so if they refresh the page, they don't lose their בשרא
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem(`cart_${restaurantId}`);
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // every single time the cart changes, save the new version to localStorage
    useEffect(() => {
        localStorage.setItem(`cart_${restaurantId}`, JSON.stringify(cart));
    }, [cart, restaurantId]);

    // add a new item into the cart
    const addToCart = (product, note = "") => {
        setCart(prevCart => {
            // check if they already have this exact item (with this exact note) in their cart
            const existingItem = prevCart.find(item => isSameItem(item, product.id, note));
            // if they do, increase the quantity by 1
            if (existingItem) {
                return updateItemQuantity(prevCart, product.id, note, 1);
            }
            // if they don't, add it as a new row with a quantity of 1
            return [...prevCart, { ...product, quantity: 1, note: note }];
        });
    };

    // remove an item or decrease its quantity
    const removeFromCart = (productId, note = "") => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => isSameItem(item, productId, note));
            if (!existingItem) return prevCart;
            // if they only have 1 left, clicking minus should delete the row entirely
            if (existingItem.quantity === 1) {
                return prevCart.filter(item => !isSameItem(item, productId, note));
            }
            // otherwise, decrease the quantity by 1
            return updateItemQuantity(prevCart, productId, note, -1);
        });
    };

    // lets the user change their special request note after the item is already in the cart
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