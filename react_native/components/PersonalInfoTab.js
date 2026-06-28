import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../apiConfig';

export default function PersonalInfoTab({ userData, onRefresh }) {
    const { setUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState({ 
        displayName: userData?.displayName || '', 
        phone: userData?.phone || '' 
    });

    const handleUpdate = async () => {
        try {
            const response = await fetch(`${API_URL}/api/users`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            if (!response.ok) throw new Error("Update failed");
            setUser(prev => ({ ...prev, ...form }));
            setIsEditing(false);
            Alert.alert("Success", "Profile updated!");
            onRefresh();
        } catch (err) {
            Alert.alert("Error", "Could not update profile");
        }
    };
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Display Name</Text>
            <TextInput 
                style={[styles.input, !isEditing && styles.disabledInput]}
                value={form.displayName}
                onChangeText={(text) => setForm({...form, displayName: text})}
                editable={isEditing}
            />

            <Text style={styles.label}>Phone Number</Text>
            <TextInput 
                style={[styles.input, !isEditing && styles.disabledInput]}
                value={form.phone}
                onChangeText={(text) => setForm({...form, phone: text})}
                editable={isEditing}
                keyboardType="phone-pad"
            />

            {isEditing ? (
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={[styles.btn, styles.saveBtn]} onPress={handleUpdate}>
                        <Text style={styles.btnText}>Save Changes</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={() => setIsEditing(false)}>
                        <Text style={styles.btnText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <TouchableOpacity style={styles.editBtn} onPress={() => setIsEditing(true)}>
                    <Text style={styles.editBtnText}>✏️ Edit Profile</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20 },
    label: { fontSize: 16, fontWeight: 'bold', marginBottom: 5, color: '#333' },
    input: { backgroundColor: '#f0f0f0', padding: 12, borderRadius: 8, marginBottom: 15 },
    disabledInput: { color: '#888' },
    buttonContainer: { flexDirection: 'row', gap: 10 },
    btn: { flex: 1, padding: 15, borderRadius: 8, alignItems: 'center' },
    saveBtn: { backgroundColor: '#00C2E8' },
    cancelBtn: { backgroundColor: '#ccc' },
    btnText: { color: '#fff', fontWeight: 'bold' },
    editBtn: { padding: 15, backgroundColor: '#f0f0f0', borderRadius: 8, alignItems: 'center' },
    editBtnText: { color: '#00C2E8', fontWeight: 'bold' }
});