import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { API_URL } from '../apiConfig';
import { getIconForCategory } from '../utils/RestaurantUtils';

// --- הפונקציה שביקשת ---
export const RestaurantStatusBadge = ({ isOpen, closingSoon }: { isOpen: boolean; closingSoon?: boolean }) => {
    const statusText = isOpen ? (closingSoon ? 'Closing Soon' : 'Open') : 'Closed';
    const bgColor = isOpen ? (closingSoon ? '#FFF3E0' : '#E8F5E9') : '#FFEDEF';
    const textColor = isOpen ? (closingSoon ? '#FF9800' : '#4CAF50') : '#FF3254';

    return (
        <View style={{ 
            backgroundColor: bgColor, 
            paddingHorizontal: 10, 
            paddingVertical: 4, 
            borderRadius: 12, 
            alignSelf: 'flex-start', 
            flexDirection: 'row'    
        }}>
            <Text style={{ color: textColor, fontWeight: 'bold', fontSize: 12 }}>
                {statusText}
            </Text>
        </View>
    );
};

interface RestaurantCardProps {
    rest: {
        id?: string;
        _id?: string;
        name: string;
        address: string;
        image?: string;
        categories?: string[];
        isOpen?: boolean;
        closingSoon?: boolean;
    };
    user: any;
    onDelete?: (id: string) => void;
    onPress: () => void;
}

export default function RestaurantCard({ rest, user, onDelete, onPress }: RestaurantCardProps) {
    const restaurant = rest || {};

    return (
        <Pressable style={styles.card} onPress={onPress}>
            <Image
                source={{
                    uri: restaurant.image?.startsWith('http')
                        ? restaurant.image
                        : `${API_URL}/${restaurant.image?.replace(/^\//, '')}`
                }}
                style={{ width: '100%', height: 150, borderTopLeftRadius: 15, borderTopRightRadius: 15 }}
            />

            <View style={styles.body}>
                <Text style={styles.name} numberOfLines={1}>{restaurant.name || 'Unnamed Restaurant'}</Text>
                <Text style={styles.address}>📍 {restaurant.address}</Text>

                <View style={styles.badgeRow}>
                    {restaurant.categories?.map((catValue, idx) => (
                        <View key={idx} style={styles.categoryBadge}>
                            <Text style={styles.categoryBadgeText}>{getIconForCategory(catValue)}</Text>
                        </View>
                    ))}
                </View>

                <RestaurantStatusBadge isOpen={!!restaurant.isOpen} closingSoon={!!restaurant.closingSoon} />

                {onDelete && (
                    <View style={styles.buttonContainer}>
                        <Pressable
                            style={styles.deleteButton}
                            onPress={(e) => {
                                e.stopPropagation();
                                if (restaurant.id || restaurant._id) {
                                    onDelete((restaurant.id || restaurant._id) as string);
                                }
                            }}
                        >
                            <Text style={styles.deleteButtonText}>🗑️ Delete</Text>
                        </Pressable>
                    </View>
                )}
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 15,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 5,
        elevation: 5,
        borderWidth: 0.7,
        borderColor: '#eee',
    },
    body: { padding: 16 },
    name: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 4 },
    address: { fontSize: 12, marginBottom: 12, marginTop: 4, color: '#666', opacity: 0.8 },
    badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
    categoryBadge: {
        backgroundColor: '#f8f9fa',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        elevation: 2,
    },
    categoryBadgeText: { fontSize: 12 },
    badgeContainer: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        alignSelf: 'flex-start', 
        marginBottom: 8,
    },
    badgeTextStatus: { fontSize: 12, fontWeight: 'bold' },
    buttonContainer: { alignItems: 'flex-end', marginTop: 8 },
    deleteButton: {
        backgroundColor: '#f5f5f5',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    deleteButtonText: { color: '#333', fontSize: 13, fontWeight: '600' }
});