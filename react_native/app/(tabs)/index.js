import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Platform, FlatList, ActivityIndicator, Pressable, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../../context/AuthContext';
import { API_URL } from '../../apiConfig';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import { useFavorites } from '../../hooks/useFavorites';
import { CATEGORIES, getIconForCategory } from '../../utils/RestaurantUtils';
import RestaurantCard from '../../components/RestaurantCard';
import MenuScreen from '../../components/MenuScreen';
import HomeHeader from '../../components/HomeHeader';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { homeStyles } from '../../styles/homeStyles';

// Function to calculate the distance between two geographical points using the Haversine formula
const getDistance = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return Infinity;
    const R = 6371; 
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2); 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    return R * c; 
};
// Main component to display the list of restaurants
export default function RestaurantList() {
    const { colors } = useTheme();
    const styles = homeStyles(colors);
    const { user, token } = useAuth();
    const { favorites, toggleFavorite } = useFavorites();
    const [isLoading, setIsLoading] = useState(true);
    const [restaurants, setRestaurants] = useState([]);
    const [noRestaurantsMessage, setNoRestaurantsMessage] = useState(null);
    const [selectedRestaurant, setSelectedRestaurant] = useState(null); 
    const [searchQuery, setSearchQuery] = useState('');
    const flatListRef = useRef(null);
    const router = useRouter();

    const activeAddress = user?.addresses?.find(addr => addr.isActive === true);

    // Fetches restaurants based on user's active address and filters out those without any products
    useEffect(() => {
        const fetchRestaurants = async () => {
            setIsLoading(true);
            try {
                let url = `${API_URL}/api/restaurants`;
                if (activeAddress?.location) {
                    const { lat, lng } = activeAddress.location;
                    url = `${API_URL}/api/restaurants?lat=${lat}&lng=${lng}`;
                }

                const response = await AuthenticatedFetch(url, token);
                if (response.ok) {
                    const data = await response.json();

const restaurantsWithProducts = await Promise.all(
    data.map(async (r) => {
        try {
            const res = await AuthenticatedFetch(
                `/api/restaurants/${r.id}/products`,
                token
            );

            const products = res.ok ? await res.json() : [];

            return products.length > 0 ? r : null;
        } catch {
            return null;
        }
    })
);

// Filter out any null values (restaurants without products) and update the state
setRestaurants(restaurantsWithProducts.filter(Boolean));
                }
            } catch (error) {
                console.error("Error fetching restaurants:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchRestaurants();
    }, [user, activeAddress]);

    // Dynamically builds the category sections (Favorites, Closest, Open Now, specific foods)
    const sections = [
        ...(user && favorites.length > 0 ? [{ 
            id: 'favorites', 
            title: 'My Favorites ⭐', 
            filter: (r) => favorites.includes(r.id) 
        }] : []),
        ...(!user ? [{ id: 'all', title: 'All', filter: () => true }] : []),
        ...(user && activeAddress?.location ? [{ 
            id: 'closest', 
            title: 'Closest to me 📍', 
            filter: (r) => r.location?.lat && r.location?.lng,
            sort: (a, b) => {
                const distA = getDistance(activeAddress.location.lat, activeAddress.location.lng, a.location?.lat, a.location?.lng);
                const distB = getDistance(activeAddress.location.lat, activeAddress.location.lng, b.location?.lat, b.location?.lng);
                return distA - distB;
            }
        }] : []),
        { id: 'open', title: 'Open Now', filter: (r) => r.isOpen },
        ...CATEGORIES.map(cat => ({
            id: cat.value,
            title: cat.label.split(' ')[0],
            filter: (r) => !!(r.categories && r.categories.includes(cat.value))
        }))
    ];

    // Handles category button clicks: scrolls to the section or shows a temporary message if empty
    const handleCategoryClick = (id) => {
        setNoRestaurantsMessage(null);
        const section = sections.find(s => s.id === id);
        
        let filtered = restaurants.filter(r => section.filter(r) && r.name?.toLowerCase().includes(searchQuery.toLowerCase()));
        
        if (filtered.length === 0) {
            setNoRestaurantsMessage(`No restaurants available in this category.`);
            setTimeout(() => setNoRestaurantsMessage(null), 1500);
        } else {
            const index = sections.findIndex(s => s.id === id);
            if (index !== -1 && flatListRef.current) {
                flatListRef.current.scrollToIndex({ index, animated: true, viewPosition: 0 });
            }
        }
    };

   if (isLoading && restaurants.length === 0) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#00c2e8" />
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: '#FFF' }}>
            <StatusBar style="dark" />
            <HomeHeader searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            
            <View style={styles.container}>
                {/* Shows a temporary alert if a clicked category has no restaurants */}
                {noRestaurantsMessage && (
                    <View style={styles.alertContainer}>
                        <Text style={styles.alertText}>{noRestaurantsMessage}</Text>
                    </View>
                )}
                {/* Horizontal scrollable navigation bar for categories */}
                <View style={styles.categoryNavWrapper}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryNav}>
                        {sections.map(sec => (
                            <Pressable key={sec.id} style={styles.categoryBtn} onPress={() => handleCategoryClick(sec.id)}>
                                <View style={styles.iconCircle}>
                                    <Text style={styles.iconText}>
                                        {sec.id === 'open' ? '🕒' : sec.id === 'closest' ? '📍' : getIconForCategory(sec.id)}
                                    </Text>
                                </View>
                                <Text style={styles.categoryLabel}>{sec.title}</Text>
                            </Pressable>
                        ))}
                    </ScrollView>
                </View>
                {/* Renders the main list of sections, or an empty state if search yields no results */}
                {searchQuery.length > 0 && restaurants.filter(r => r.name?.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No restaurants found for "{searchQuery}"</Text>
                    </View>
                ) : (
                    <FlatList
                        ref={flatListRef}
                        data={sections}
                        keyExtractor={(item) => item.id}
                        keyboardShouldPersistTaps="handled"
                        renderItem={({ item: section }) => {
                            let filteredData = restaurants.filter(r => {
                                const matchesCategory = section.filter(r);
                                const matchesSearch = r.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                                      r.description?.toLowerCase().includes(searchQuery.toLowerCase());
                                return matchesCategory && (searchQuery === '' || matchesSearch);
                            });

                            if (section.sort) {
                                filteredData = filteredData.sort(section.sort);
                            }

                            if (filteredData.length === 0) return null;
                            return (
                                <View style={styles.sectionContainer}>
                                    <Text style={styles.sectionTitle}>{section.title}</Text>
                                    {/* Horizontal list of restaurant cards for each specific section */}
                                    <FlatList
                                        horizontal
                                        data={filteredData}
                                        keyExtractor={(rest) => rest.id}
                                        showsHorizontalScrollIndicator={false}
                                        keyboardShouldPersistTaps="handled"
                                        renderItem={({ item: rest }) => (
                                            <View style={styles.cardWrapper}>
                                                <RestaurantCard 
                                                    rest={rest} 
                                                    user={user}
                                                    isFavorite={favorites.includes(rest.id)}
                                                    toggleFavorite={() => toggleFavorite(rest.id)}
                                                    onPress={() => setSelectedRestaurant(rest)} 
                                                />
                                            </View>
                                        )}
                                    />
                                </View>
                            );
                        }}
                    />
                )}
                {/* Modal screen that opens when a specific restaurant is selected */}
                <MenuScreen 
                    visible={!!selectedRestaurant}
                    restaurantId={selectedRestaurant ? (selectedRestaurant.id || selectedRestaurant._id) : null} 
                    token={token}
                    isFavorite={selectedRestaurant ? favorites.includes(selectedRestaurant.id || selectedRestaurant._id) : false}
                    onToggleFavorite={() => {
                        if (selectedRestaurant) {
                            toggleFavorite(selectedRestaurant.id || selectedRestaurant._id);
                        }
                    }}
                    onClose={() => setSelectedRestaurant(null)} 
                />
            </View>
        </View>
    );
}