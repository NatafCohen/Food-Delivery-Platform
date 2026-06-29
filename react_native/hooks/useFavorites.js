import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../context/AuthContext';

export function useFavorites() {
    const { user } = useAuth();
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        const loadFavorites = async () => {
            if (!user) {
                setFavorites([]);
                return;
            }
            try {
                const saved = await AsyncStorage.getItem(`favorites_${user.id}`);
                if (saved) {
                    setFavorites(JSON.parse(saved));
                }
            } catch (error) {
                console.error("Error loading favorites:", error);
            }
        };
        loadFavorites();
    }, [user]);

    const toggleFavorite = async (restaurantId) => {
        if (!user) return;
        
        try {
            const newFavorites = favorites.includes(restaurantId)
                ? favorites.filter(id => id !== restaurantId)
                : [...favorites, restaurantId];
            
            setFavorites(newFavorites);
            await AsyncStorage.setItem(`favorites_${user.id}`, JSON.stringify(newFavorites));
        } catch (error) {
            console.error("Error saving favorite:", error);
        }
    };

    return { favorites, toggleFavorite };
}