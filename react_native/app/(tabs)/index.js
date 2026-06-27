import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Platform, FlatList, ActivityIndicator, Pressable, ScrollView, StyleSheet, Modal } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { API_URL } from '../../apiConfig';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import RestaurantCard from '../../components/RestaurantCard';
import { CATEGORIES, getIconForCategory } from '../../utils/RestaurantUtils';
import MenuScreen from '../../components/MenuScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import HomeHeader from '../../components/HomeHeader';

export default function RestaurantList() {
    const { user, token } = useAuth();
    const [isLoading, setIsLoading] = useState(true);
    const [restaurants, setRestaurants] = useState([]);
    const [noRestaurantsMessage, setNoRestaurantsMessage] = useState(null);
    const [selectedRestaurant, setSelectedRestaurant] = useState(null); 
    const [searchQuery, setSearchQuery] = useState('');
    const flatListRef = useRef(null);

    useEffect(() => {
        const fetchRestaurants = async () => {
            setIsLoading(true);
            try {
                const response = await AuthenticatedFetch(`${API_URL}/api/restaurants`, token);
                if (response.ok) {
                    const data = await response.json();
                    setRestaurants(data);
                }
            } catch (error) {
                console.error("Error fetching restaurants:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchRestaurants();
    }, [user]);

    const sections = [
        ...(!user ? [{ id: 'all', title: 'All', filter: () => true }] : []),
        { id: 'open', title: 'Open Now', filter: (r) => r.isOpen },
        ...CATEGORIES.map(cat => ({
            id: cat.value,
            title: cat.label.split(' ')[0],
            filter: (r) => !!(r.categories && r.categories.includes(cat.value))
        }))
    ];

    const handleCategoryClick = (id) => {
        setNoRestaurantsMessage(null);
        const section = sections.find(s => s.id === id);
        const filtered = restaurants.filter(r => {
            const matchesCategory = section.filter(r);
            const matchesSearch = r.name?.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && (searchQuery === '' || matchesSearch);
        });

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

    if (isLoading) return <View style={styles.center}><ActivityIndicator size="large" color="#FF3254" /></View>;

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', marginTop: Platform.OS === 'ios' ? -50 : 0 }} edges={['top']}>
            <StatusBar style="dark" />
            <HomeHeader searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <View style={styles.container}>
                {noRestaurantsMessage && (
                    <View style={styles.alertContainer}>
                        <Text style={styles.alertText}>{noRestaurantsMessage}</Text>
                    </View>
                )}

                <View style={styles.categoryNavWrapper}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryNav}>
                        {sections.map(sec => (
                            <Pressable key={sec.id} style={styles.categoryBtn} onPress={() => handleCategoryClick(sec.id)}>
                                <View style={styles.iconCircle}>
                                    <Text style={styles.iconText}>{getIconForCategory(sec.id)}</Text>
                                </View>
                                <Text style={styles.categoryLabel}>{sec.title}</Text>
                            </Pressable>
                        ))}
                    </ScrollView>
                </View>

                {searchQuery.length > 0 && restaurants.filter(r => 
                    r.name?.toLowerCase().includes(searchQuery.toLowerCase())
                ).length === 0 ? (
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
                            const filteredData = restaurants.filter(r => {
                                const matchesCategory = section.filter(r);
                                const matchesSearch = r.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                                      r.description?.toLowerCase().includes(searchQuery.toLowerCase());
                                return matchesCategory && (searchQuery === '' || matchesSearch);
                            });

                            if (filteredData.length === 0) return null;

                            return (
                                <View style={styles.sectionContainer}>
                                    <Text style={styles.sectionTitle}>{section.title}</Text>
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

                <MenuScreen 
                    visible={!!selectedRestaurant}
                    restaurantId={selectedRestaurant ? selectedRestaurant.id : null} 
                    onClose={() => setSelectedRestaurant(null)} 
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    categoryNavWrapper: { paddingVertical: 12, borderBottomWidth: 1,  borderBottomColor: '#f0f0f0', marginBottom: 15, },
    categoryNav: { paddingHorizontal: 16, gap: 16 },
    categoryBtn: { alignItems: 'center', width: 75 },
    iconCircle: { width: 55, height: 55, borderRadius: 27.5, backgroundColor: '#f5f5f5', alignItems: 'center', justifyContent: 'center' },
    iconText: { fontSize: 22 },
    categoryLabel: { fontSize: 11, fontWeight: 'bold', marginTop: 6, textAlign: 'center' },
    sectionContainer: { marginBottom: 24 },
    sectionTitle: { fontSize: 19, fontWeight: 'bold', marginHorizontal: 16, marginBottom: 12 },
    cardWrapper: { width: 300, marginHorizontal: 8 },
    alertContainer: { position: 'absolute', top: 50, left: 20, right: 20, zIndex: 999, backgroundColor: '#FF3254', padding: 10, borderRadius: 25, alignItems: 'center' },
    alertText: { color: '#fff', fontWeight: 'bold' },
    emptyContainer: { marginTop: 50, alignItems: 'center', padding: 20},
    emptyText: { fontSize: 16, color: '#8E8E93', textAlign: 'center'}
});