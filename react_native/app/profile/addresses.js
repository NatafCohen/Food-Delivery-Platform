import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import { useAuth } from '../../context/AuthContext';

export default function AddressesScreen() {
    const { user } = useAuth();
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAddresses = async () => {
            try {
                setLoading(true);
                const response = await AuthenticatedFetch(`/api/users/${user.id}`);
                if (!response.ok) throw new Error("Failed to load addresses");
                const data = await response.json();
                setAddresses(data.addresses || []);
            } catch (err) {
                setError('Could not load your addresses.');
            } finally {
                setLoading(false);
            }
        };

        if (user?.id) fetchAddresses();
    }, [user?.id]);

    if (loading) return (
        <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#00C2E8" />
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Addresses</Text>
            
            {addresses.length === 0 ? (
                <Text style={styles.emptyText}>No addresses saved yet.</Text>
            ) : (
                <FlatList
                    data={addresses}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.addressCard}>
                            <Text style={styles.addressText}>📍 {item.address || item}</Text>
                        </View>
                    )}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f8f8', padding: 20 },
    centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#333' },
    addressCard: { 
        backgroundColor: '#fff', padding: 18, borderRadius: 12, marginBottom: 12,
        borderWidth: 1, borderColor: '#eee' 
    },
    addressText: { fontSize: 16, color: '#333' },
    emptyText: { textAlign: 'center', color: '#777', marginTop: 20 }
});