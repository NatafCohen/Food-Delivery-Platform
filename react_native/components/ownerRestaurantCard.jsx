import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router'; 
import { API_URL } from '../apiConfig';


export default function RestaurantCard({ restaurant, onDelete }) {
const router = useRouter();

    const handlePress = () => {
        router.push({
            pathname: '/ownerManagementPage',
            params: { id: restaurant.id }
        });
    };


    return (
        <TouchableOpacity 
            style={styles.cardContainer} 
            onPress={handlePress}
            activeOpacity={0.8}
        >
            <Image
                source={{ 
                    uri: restaurant.image?.startsWith('http') 
                    ? restaurant.image 
                    : `${API_URL}/${restaurant.image?.replace(/^\//, '')}` 
                }}  
                style={styles.cardImage}
            />

            <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{restaurant.name}</Text>
                
                <Text style={styles.cardText}>
                    📍 {restaurant.address}
                </Text>

                {restaurant.categories && restaurant.categories.length > 0 && (
                    <View style={styles.categoriesContainer}>
                        {restaurant.categories.map((cat, idx) => (
                            <View key={idx} style={styles.badge}>
                                <Text style={styles.badgeText}>🏷️ {cat}</Text>
                            </View>
                        ))}
                    </View>
                )}

                <View style={styles.footer}>
                    <TouchableOpacity
                        style={styles.deleteBtn}
                        onPress={(e) => {
                            e.stopPropagation(); 
                            onDelete(restaurant.id);
                        }}
                    >
                        <Text style={styles.deleteBtnText}>🗑️ Delete</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 20,
        elevation: 3, // צל לאנדרואיד
        shadowColor: '#000', // צל ל-iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardImage: {
        width: '100%',
        height: 160,
    },
    cardBody: {
        padding: 16,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    cardText: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
    },
    categoriesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 12,
    },
    badge: {
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        marginRight: 6,
        marginBottom: 6,
    },
    badgeText: {
        fontSize: 12,
        color: '#333',
    },
    footer: {
        alignItems: 'flex-end',
        marginTop: 5,
    },
    deleteBtn: {
        backgroundColor: '#ff4d4d',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },
    deleteBtnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
});