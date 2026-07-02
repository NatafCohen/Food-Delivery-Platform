import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../apiConfig';
import { PersonalInfoTabStyles } from '../styles/PersonalInfoTabStyles';
import { useTheme } from '../context/ThemeContext';

// A component to display and edit personal information of the user, with a toggle for editing mode
export default function PersonalInfoTab({ userData, onRefresh }) {
    const { colors } = useTheme();
    const styles = PersonalInfoTabStyles(colors);
    const { user, setUser } = useAuth(); 
    const [isEditing, setIsEditing] = useState(false);
    // Form state to manage user input for display name and phone number
    const [form, setForm] = useState({ 
        userName: userData?.username || user?.username || '',
        displayName: userData?.displayName || user?.displayName || '', 
        phone: userData?.phone || user?.phone || '' 
    });
    // Handles the update of user information by sending a PUT request to the server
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
    // Renders the personal information form with conditional editing capabilities
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Username</Text>
            {/* Display name field, editable when isEditing is true */}
            <TextInput 
                style={[styles.input, !isEditing && styles.disabledInput]}
                value={form.userName}
                editable={false}
            />

            <Text style={styles.label}>Display Name</Text>
            {/* Phone number field, supports numeric keyboard and is editable in edit mode */}
            <TextInput 
                style={[styles.input, !isEditing && styles.disabledInput]}
                value={form.displayName}
                onChangeText={(text) => setForm({...form, displayName: text})}
                editable={isEditing}
            />
            {/* Toggle between Edit/Save actions based on current mode */}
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
                        <Text style={styles.btnText}>Save</Text>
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