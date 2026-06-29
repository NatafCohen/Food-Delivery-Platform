import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity, Alert, Modal, TextInput } from 'react-native';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import { useAuth } from '../../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';

export default function AddressesScreen() {
    const { user, token, switchActiveAddress, setUser } = useAuth();
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const [showAddModal, setShowAddModal] = useState(false);
    const [newLabel, setNewLabel] = useState('');
    const [newAddressStr, setNewAddressStr] = useState('');

    const fetchAddresses = async () => {
        try {
            setLoading(true);
            const response = await AuthenticatedFetch(`/api/users/${user.id}`, token);
            if (!response.ok) throw new Error("Failed to load addresses");
            const data = await response.json();
            setAddresses(data.addresses || []);
            setUser(prev => ({ ...prev, addresses: data.addresses || [] }));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user?.id) fetchAddresses();
    }, [user?.id, token]);

    const handleDelete = (addrId) => {
        Alert.alert("Delete Address", "Are you sure?", [
            { text: "Cancel", style: "cancel" },
            { 
                text: "Delete", style: "destructive", 
                onPress: async () => {
                    try {
                        const res = await AuthenticatedFetch(`/api/users/${user.id}/addresses/${addrId}`, token, { method: 'DELETE' });
                        if (res.ok) fetchAddresses();
                        else throw new Error("Failed to delete");
                    } catch (e) { Alert.alert("Error", e.message); }
                }
            }
        ]);
    };

    const handleAddAddress = async () => {
        if (!newLabel || !newAddressStr) return Alert.alert("Error", "Please fill all fields");
        try {
            const res = await AuthenticatedFetch(`/api/users/${user.id}/addresses`, token, {
                method: 'POST',
                body: JSON.stringify({ label: newLabel, address: newAddressStr })
            });
            if (!res.ok) throw new Error("Failed to add address");
            setShowAddModal(false);
            setNewLabel('');
            setNewAddressStr('');
            fetchAddresses();
        } catch (e) {
            Alert.alert("Error", e.message);
        }
    };

    if (loading) return <View style={styles.centerContainer}><ActivityIndicator size="large" color="#00C2E8" /></View>;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Addresses</Text>
            
            <FlatList
                data={addresses}
                keyExtractor={(item, index) => item.id || index.toString()}
                ListEmptyComponent={<Text style={styles.emptyText}>No addresses saved yet.</Text>}
                renderItem={({ item }) => (
                    <View style={[styles.addressCard, item.isActive && styles.activeCard]}>
                        <View style={styles.addressInfo}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Text style={styles.label}>{item.label || 'Saved Address'}</Text>
                                {item.isHome && <Text style={styles.homeBadge}>HOME</Text>}
                            </View>
                            <Text style={styles.addressText}>{item.address}</Text>
                        </View>
                        
                        <View style={styles.actionsRow}>
                            {item.isActive ? (
                                <Text style={styles.activeText}>✓ Active</Text>
                            ) : (
                                <TouchableOpacity onPress={() => switchActiveAddress(item.id)} style={styles.actionBtn}>
                                    <Text style={styles.actionBtnText}>Set Active</Text>
                                </TouchableOpacity>
                            )}

                            {!item.isHome && (
                                <TouchableOpacity onPress={() => handleDelete(item.id)} style={[styles.actionBtn, { backgroundColor: '#FFEDEF' }]}>
                                    <Ionicons name="trash-outline" size={16} color="#FF3254" />
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                )}
            />

            <TouchableOpacity style={styles.addButton} onPress={() => setShowAddModal(true)}>
                <Text style={styles.addButtonText}>+ Add New Address</Text>
            </TouchableOpacity>

            <Modal visible={showAddModal} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Add New Address</Text>
                        <TextInput style={styles.input} placeholder="Label (e.g. Work)" value={newLabel} onChangeText={setNewLabel} />
                        <TextInput style={styles.input} placeholder="Full Address" value={newAddressStr} onChangeText={setNewAddressStr} />
                        
                        <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
                            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: '#00C2E8' }]} onPress={handleAddAddress}>
                                <Text style={styles.modalBtnText}>Save</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: '#eee' }]} onPress={() => setShowAddModal(false)}>
                                <Text style={[styles.modalBtnText, { color: '#333' }]}>Cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f8f8', padding: 20 },
    centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#333' },
    addressCard: { backgroundColor: '#fff', padding: 18, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#eee' },
    activeCard: { borderColor: '#00C2E8', backgroundColor: '#F0FAFF' },
    addressInfo: { marginBottom: 12 },
    label: { fontSize: 16, fontWeight: 'bold', color: '#333' },
    homeBadge: { backgroundColor: '#FFC107', color: '#fff', fontSize: 10, fontWeight: 'bold', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 10, marginLeft: 8 },
    addressText: { fontSize: 14, color: '#666', marginTop: 4 },
    actionsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#f0f0f0', paddingTop: 12 },
    activeText: { color: '#00C2E8', fontWeight: 'bold', fontSize: 14 },
    actionBtn: { paddingVertical: 6, paddingHorizontal: 12, backgroundColor: '#eaf4f7', borderRadius: 20 },
    actionBtnText: { color: '#008ba3', fontWeight: '600', fontSize: 13 },
    emptyText: { textAlign: 'center', color: '#777', marginTop: 20 },
    addButton: { backgroundColor: '#00C2E8', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
    addButtonText: { color: '#fff', fontWeight: 'bold' },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
    modalContent: { backgroundColor: '#fff', padding: 20, borderRadius: 15 },
    modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
    input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 15 },
    modalBtn: { flex: 1, padding: 12, borderRadius: 8, alignItems: 'center' },
    modalBtnText: { color: '#fff', fontWeight: 'bold' }
});