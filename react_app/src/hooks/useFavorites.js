import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

// custom hook to manage the user's favorite restaurants
export function useFavorites() {
    const { user } = useAuth();
    // Set up the favorites state.
    const [favorites, setFavorites] = useState(() => {
        // if nobody is logged in, return an empty array
        if (!user) return [];
        // look for saved favorites tied to this user's ID
        const saved = localStorage.getItem(`favorites_${user.id}`);
        return saved ? JSON.parse(saved) : [];
    });

    // every single time the favorites list changes, immediately back it up to localStorage
    useEffect(() => {
        if (user) {
            localStorage.setItem(`favorites_${user.id}`, JSON.stringify(favorites));
        }
    }, [favorites, user]);

    // function that flips a restaurant between favorite and not favorite
    const toggleFavorite = (e, restaurantId) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        // if they aren't logged in, they can't save favorites
        if (!user) return;
        // update the state: if it's already in the list, filter it out. If it's not, push it in.
        setFavorites(prev => 
            prev.includes(restaurantId) 
                ? prev.filter(id => id !== restaurantId) 
                : [...prev, restaurantId]
        );
    };
    return { favorites, toggleFavorite };
}