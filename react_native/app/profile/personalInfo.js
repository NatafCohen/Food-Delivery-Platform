import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Image } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { AuthenticatedFetch } from '../../context/AuthenticatedFetch';
import * as ImagePicker from 'expo-image-picker';
import { personalInfoStyles } from '../../styles/personalInfoStyles';
import { API_URL } from '../../apiConfig';
import {Stack } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';

export default function PersonalInfoScreen() {
    const { colors } = useTheme();
    const styles = personalInfoStyles(colors);
    const { user, setUser, token } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState({ 
        displayName: user?.displayName || '', 
        phone: user?.phone || '',
        username: user?.username || '',
        image: user?.image || '' 
    });

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5,
            base64: true
        });

        if (!result.canceled) {
            const base64Img = `data:image/jpeg;base64,${result.assets[0].base64}`;
            setForm({ ...form, image: base64Img });
        }
    };

    const imageMapping = {
    '/images/defaultUser.png': require('../../assets/images/defaultUser.png'),
    };

    const fallbackImage = require('../../assets/images/defaultUser.png');

    const handleSave = async () => {
        try {
            const response = await AuthenticatedFetch(`/api/users`, token, {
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
            <Stack.Screen 
                options={{ 
                    title: 'Personal Info',
                    headerBackTitle: 'Back',
                }} 
            />
            <Text style={styles.title}>Personal Info</Text>
            
            <View style={{ alignItems: 'center', marginBottom: 20 }}>
                <Image
                    source={
                        !form.image
                        ? fallbackImage
                        : form.image.startsWith('data:')
                            ? { uri: form.image }
                            : imageMapping[form.image] || fallbackImage
                    }
                    style={styles.avatar}
                    />
                {isEditing && (
                    <TouchableOpacity onPress={pickImage} style={styles.uploadBtn}>
                        <Text style={styles.uploadBtnText}>📷 Change Photo</Text>
                    </TouchableOpacity>
                )}
                
            </View>

            <Text style={styles.label}>Display Name</Text>
            <TextInput style={styles.input} value={form.displayName} onChangeText={t => setForm({...form, displayName: t})} editable={isEditing} />
            <Text style={styles.label}>Username</Text>
            <TextInput style={styles.input} value={form.username} onChangeText={t => setForm({...form, username: t})} editable={isEditing} autoCapitalize="none" />
            <Text style={styles.label}>Phone</Text>
            <TextInput style={styles.input} value={form.phone} onChangeText={t => setForm({...form, phone: t})} editable={isEditing} keyboardType="phone-pad" />

            {isEditing ? (
                <View style={{ flexDirection: 'row', gap: 10 }}>
                    <TouchableOpacity style={[styles.actionBtn, { flex: 1 }]} onPress={handleSave}>
                        <Text style={styles.btnText}>Save</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionBtn, { flex: 1, backgroundColor: '#ccc' }]} onPress={() => setIsEditing(false)}>
                        <Text style={styles.btnText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <TouchableOpacity style={styles.actionBtn} onPress={() => setIsEditing(true)}>
                    <Text style={styles.btnText}>Edit Profile</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}