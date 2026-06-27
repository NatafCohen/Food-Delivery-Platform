import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';

export default function PersonalInfoScreen() {
    const { user, setUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState({ displayName: user?.displayName || '', phone: user?.phone || '' });

    const handleSave = async () => {
        try {
            const response = await AuthenticatedFetch(`/api/users`, {
                method: 'PUT',
                body: JSON.stringify(form)
            });
            if (!response.ok) throw new Error("Failed to update");
            setUser(prev => ({ ...prev, ...form }));
            setIsEditing(false);
            Alert.alert("Success", "Profile updated!");
        } catch (err) {
            Alert.alert("Error", err.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Personal Info</Text>
            <Text style={styles.label}>Display Name</Text>
            <TextInput style={styles.input} value={form.displayName} onChangeText={t => setForm({...form, displayName: t})} editable={isEditing} />
            
            <Text style={styles.label}>Phone</Text>
            <TextInput style={styles.input} value={form.phone} onChangeText={t => setForm({...form, phone: t})} editable={isEditing} keyboardType="phone-pad" />

            <TouchableOpacity style={styles.actionBtn} onPress={isEditing ? handleSave : () => setIsEditing(true)}>
                <Text style={styles.btnText}>{isEditing ? "Save" : "Edit Profile"}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
    label: { color: '#666', marginBottom: 5 },
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 15 },
    actionBtn: { backgroundColor: '#00C2E8', padding: 15, borderRadius: 8, alignItems: 'center' },
    btnText: { color: '#fff', fontWeight: 'bold' }
});