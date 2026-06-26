import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import { useAuth } from '../../context/AuthContext';
import { validatePassword } from '../../utils/validators';
import PasswordInput from '../../components/PasswordInput';

export default function SecurityScreen() {
    const { user } = useAuth();
    const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

    const handleChangePassword = async () => {
        const passErr = validatePassword(form.newPassword);
        if (passErr) {
            Alert.alert("Error", passErr);
            return;
        }

        if (form.newPassword !== form.confirmPassword) {
            Alert.alert("Error", "New passwords do not match");
            return;
        }

        try {
            const response = await AuthenticatedFetch(`/api/users/${user.id}/password`, {
                method: 'PATCH',
                body: JSON.stringify({ currentPassword: form.currentPassword, newPassword: form.newPassword })
            });
            
            if (!response.ok) throw new Error("Failed to update password");
            
            Alert.alert("Success", "Password updated successfully!");
            setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            Alert.alert("Error", err.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Change Password</Text>
            
            <PasswordInput 
                placeholder="Current Password" 
                value={form.currentPassword} 
                onChangeText={t => setForm({...form, currentPassword: t})} 
            />
            <PasswordInput 
                placeholder="New Password" 
                value={form.newPassword} 
                onChangeText={t => setForm({...form, newPassword: t})} 
            />
            <PasswordInput 
                placeholder="Confirm New Password" 
                value={form.confirmPassword} 
                onChangeText={t => setForm({...form, confirmPassword: t})} 
            />
            
            <TouchableOpacity style={styles.button} onPress={handleChangePassword}>
                <Text style={styles.buttonText}>Update Password</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
    button: { backgroundColor: '#00C2E8', padding: 15, borderRadius: 8, alignItems: 'center' },
    buttonText: { color: '#fff', fontWeight: 'bold' }
});