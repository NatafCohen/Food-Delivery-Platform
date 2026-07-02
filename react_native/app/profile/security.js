import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, Platform } from 'react-native';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import { useAuth } from '../../context/AuthContext';
import { validatePassword } from '../../utils/validators';
import PasswordInput from '../../components/PasswordInput';
import { Ionicons } from '@expo/vector-icons';
import { securityStyles } from '../../styles/securityStyles';
import {Stack } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';

// Handles user security settings, specifically password updates.
export default function SecurityScreen() {
    const { user, token } = useAuth();
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const { colors } = useTheme();
    const styles = securityStyles(colors);

    // Validates inputs and submits a PATCH request to the server to update the user's password.
    const handleChangePassword = async () => {
        const passErr = validatePassword(form.newPassword);
        if (passErr) return Platform.OS === 'web' ? window.alert(passErr) : Alert.alert("Error", passErr);
        if (form.newPassword !== form.confirmPassword) return Platform.OS === 'web' ? window.alert("Passwords do not match") : Alert.alert("Error", "Passwords do not match");

        try {
            const response = await AuthenticatedFetch(`/api/users/${user.id}/password`, token, {
                method: 'PATCH',
                body: JSON.stringify({ currentPassword: form.currentPassword, newPassword: form.newPassword })
            });
            if (!response.ok) throw new Error("Failed to update password");
            
            Platform.OS === 'web' ? window.alert("Password updated successfully!") : Alert.alert("Success", "Password updated successfully!");
            setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setShowForm(false);
        } catch (err) {
            Platform.OS === 'web' ? window.alert(err.message) : Alert.alert("Error", err.message);
        }
    };
    // Displays the main security menu if the change password form is hidden.
    if (!showForm) {
        return (
            <View style={styles.container}>
                <Stack.Screen options={{  title: 'Security',  headerBackTitle: 'Back', }} />
                <Text style={styles.title}>Security</Text>
                <TouchableOpacity style={styles.menuItem} onPress={() => setShowForm(true)}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Ionicons name="key-outline" size={24} color="#00C2E8" />
                        <Text style={styles.menuText}>Change Password</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#ccc" />
                </TouchableOpacity>
            </View>
        );
    }
    // Displays the form to change the password when triggered by the user.
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => setShowForm(false)} style={styles.backBtn}>
                <Ionicons name="arrow-back" size={20} color="#00C2E8" />
                <Text style={styles.backBtnText}>Back to Security</Text>
            </TouchableOpacity>
            {/* Password input fields for current and new credentials */}
            <Text style={styles.title}>Change Password</Text>
            <PasswordInput placeholder="Enter current password" value={form.currentPassword} onChangeText={t => setForm({...form, currentPassword: t})} />
            <PasswordInput placeholder="Enter new password" value={form.newPassword} onChangeText={t => setForm({...form, newPassword: t})} />
            <PasswordInput placeholder="Re-enter new password" value={form.confirmPassword} onChangeText={t => setForm({...form, confirmPassword: t})} />
            
            <TouchableOpacity style={styles.button} onPress={handleChangePassword}>
                <Text style={styles.buttonText}>Update Password</Text>
            </TouchableOpacity>
        </View>
    );
}