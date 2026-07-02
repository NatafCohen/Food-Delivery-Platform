import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity, Alert, Modal, TextInput, Platform } from 'react-native';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import { useAuth } from '../../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { AddressesStyles } from '../../styles/AddressesStyles';
import { validateLatitude, validateLongitude } from '../../utils/validators';
import {Stack } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';

// Manages the user's delivery addresses, allowing them to add, delete, and set active/home addresses.
export default function AddressesScreen() {
    const { colors } = useTheme();
    const styles = AddressesStyles(colors);
    const { user, token, switchActiveAddress, setUser } = useAuth();
    const addresses = user?.addresses || [];
    const [loading, setLoading] = useState(true);
    
    const [showAddModal, setShowAddModal] = useState(false);
    const [newLabel, setNewLabel] = useState('');
    const [newAddressStr, setNewAddressStr] = useState('');
    const [newLat, setNewLat] = useState('');
    const [newLng, setNewLng] = useState('');
    const [addrErrors, setAddrErrors] = useState({});

    // Fetches the latest address list from the server and updates the global user state.
    const fetchAddresses = async () => {
        try {
            setLoading(true);
            const response = await AuthenticatedFetch(`/api/users/${user.id}`, token);
            if (!response.ok) throw new Error("Failed to load addresses");
            const data = await response.json();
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
    // Sends a delete request to the API and refreshes the list on success.
    const deleteAddress = async (addrId) => {
        try {
            const res = await AuthenticatedFetch(
                `/api/users/${user.id}/addresses/${addrId}`,
                token,
                { method: 'DELETE' }
            );

            if (!res.ok) throw new Error("Failed to delete");

            fetchAddresses();
        } catch (e) {
            if (Platform.OS === "web") {
                window.alert(e.message);
            } else {
                Alert.alert("Error", e.message);
            }
        }
    };

    // Prompts the user with a confirmation dialog before triggering the delete action
    const handleDelete = (addrId) => {
        if (Platform.OS === "web") {
            const confirmed = window.confirm("Delete this address?");
            if (confirmed) {
                deleteAddress(addrId);
            }
        } else {
            Alert.alert(
                "Delete Address",
                "Are you sure?",
                [
                    { text: "Cancel", style: "cancel" },
                    {
                        text: "Delete",
                        style: "destructive",
                        onPress: () => deleteAddress(addrId),
                    },
                ]
            );
        }
    };

    // Validates the form, submits a new address to the server, and resets the modal state.
    const handleAddAddress = async () => {
        if (!newLabel || !newAddressStr || !newLat || !newLng) return Alert.alert("Error", "Please fill all fields");
        try {
            const res = await AuthenticatedFetch(`/api/users/${user.id}/addresses`, token, {
                method: 'POST',
                body: JSON.stringify({ 
                    label: newLabel, 
                    address: newAddressStr,
                    location: { lat: parseFloat(newLat), lng: parseFloat(newLng) }
                })
            });
            if (!res.ok) throw new Error("Failed to add address");
            setShowAddModal(false);
            setNewLabel('');
            setNewAddressStr('');
            setNewLat('');
            setNewLng('');
            fetchAddresses();
        } catch (e) {
            Alert.alert("Error", e.message);
        }
    };

    // Updates a specific address to be the user's primary "Home" address.
    const handleSetHome = async (addrId) => {
        try {
            const res = await AuthenticatedFetch(`/api/users/${user.id}/addresses/${addrId}/home`, token, { 
                method: 'PATCH' 
            });
            if (!res.ok) throw new Error("Failed to set home address");

            const updatedAddresses = addresses.map(addr => ({
                ...addr,
                isHome: addr.id === addrId
            }));

            setUser(prev => ({ ...prev, addresses: updatedAddresses }));
            
            Alert.alert("Success", "Home address updated!");
        } catch (e) {
            Alert.alert("Error", e.message);
        }
    };

    const homeAddress = addresses.find(addr => addr.isHome);
    const otherAddresses = addresses.filter(addr => !addr.isHome);
    if (loading) return <View style={styles.centerContainer}><ActivityIndicator size="large" color="#00C2E8" /></View>;

    return (
        <ScrollView style={styles.container}>
            <Stack.Screen options={{  title: 'My Addresses',  headerBackTitle: 'Back', }} />
            <Text style={styles.title}>My Addresses</Text>
            {/* Displays the designated Home Address at the top with a distinct layout */}
            {homeAddress && (
                <View style={{ marginBottom: 20 }}>
                    <Text style={styles.sectionHeader}>🏡 Home Address</Text>
                    <View style={[styles.addressCard, styles.activeCard]}>
                        <Text style={styles.label}>{homeAddress.label}</Text>
                        <Text style={styles.addressText}>{homeAddress.address}</Text>
                        <View style={styles.actionsRow}>
                            {homeAddress.isActive ? (
                                <Text style={styles.activeText}>✓ Active</Text>
                            ) : (
                                <TouchableOpacity onPress={() => switchActiveAddress(homeAddress.id)} style={styles.actionBtn}>
                                    <Text style={styles.actionBtnText}>Set Active</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                </View>
            )}
            {/* Lists all other saved addresses with options to set as active, set as home, or delete */}
            {otherAddresses.length > 0 && (
                <View>
                    <Text style={styles.sectionHeader}>📍 Other Addresses</Text>
                    {otherAddresses.map((item, index) => (
                        <View key={item.id || index} style={styles.addressCard}>
                            <Text style={styles.label}>{item.label}</Text>
                            <Text style={styles.addressText}>{item.address}</Text>
                        
                            <View style={styles.actionsRow}>
                                {item.isActive ? (
                                    <Text style={styles.activeText}>✓ Active</Text>
                                ) : (
                                    <TouchableOpacity onPress={() => switchActiveAddress(item.id)} style={styles.actionBtn}>
                                        <Text style={styles.actionBtnText}>Set Active</Text>
                                    </TouchableOpacity>
                                )}

                                {!item.isHome && (
                                    <TouchableOpacity 
                                        onPress={() => handleSetHome(item.id)} 
                                        style={[styles.actionBtn, { backgroundColor: '#FFC107' }]}
                                    >
                                        <Text style={[styles.actionBtnText, { color: '#000' }]}>Set Home</Text>
                                    </TouchableOpacity>
                                )}
                                <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'flex-end', gap: 10 }}>                                    {!item.isHome && (
                                    <TouchableOpacity 
                                        onPress={() => handleDelete(item.id)} 
                                        style={[styles.actionBtn, { backgroundColor: '#FFEDEF' }]}
                                    >
                                        <Ionicons name="trash-outline" size={16} color="#FF3254" />
                                    </TouchableOpacity>
                                    )}
                                </View>
                            </View>
                        </View>
                    ))}
                </View>
            )}

            <TouchableOpacity style={styles.addButton} onPress={() => setShowAddModal(true)}>
                <Text style={styles.addButtonText}>+ Add New</Text>
            </TouchableOpacity>
            {/* Modal overlay containing the form to add a new address */}
            <Modal visible={showAddModal} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Add New Address</Text>
                        <TextInput style={styles.input} placeholder="Label (e.g. Work)" value={newLabel} onChangeText={setNewLabel} />
                        <TextInput style={styles.input} placeholder="Full Address" value={newAddressStr} onChangeText={setNewAddressStr} />
                        {/* Real-time validation for Latitude input */}
                        <TextInput 
                            style={styles.input} 
                            placeholder="Latitude" 
                            value={newLat} 
                            onChangeText={(t) => {
                                const cleaned = t.replace(/[^0-9.-]/g, '');
                                setNewLat(cleaned);
                                setAddrErrors(prev => ({...prev, lat: validateLatitude(cleaned)}));
                            }} 
                            keyboardType="numeric" 
                        />
                        {addrErrors.lat ? <Text style={{ color: 'red', fontSize: 12, marginBottom: 10 }}>{addrErrors.lat}</Text> : null}
                        {/* Real-time validation for Longitude input */}
                        <TextInput 
                            style={styles.input} 
                            placeholder="Longitude" 
                            value={newLng} 
                            onChangeText={(t) => {
                                const cleaned = t.replace(/[^0-9.-]/g, '');
                                setNewLng(cleaned);
                                setAddrErrors(prev => ({...prev, lng: validateLongitude(cleaned)}));
                            }} 
                            keyboardType="numeric" 
                        />
                        {addrErrors.lng ? <Text style={{ color: 'red', fontSize: 12, marginBottom: 10 }}>{addrErrors.lng}</Text> : null}
                        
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
        </ScrollView>
    );
}