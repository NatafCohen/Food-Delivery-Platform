import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export function useFavorites() {
    const { user } = useAuth();
    const [favorites, setFavorites] = useState([]);

    const toggleFavorite = (restaurantId) => {
        if (!user) return;
        setFavorites(prev => 
            prev.includes(restaurantId) 
                ? prev.filter(id => id !== restaurantId) 
                : [...prev, restaurantId]
        );
    };
    
    return { favorites, toggleFavorite };
}