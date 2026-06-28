import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { globalStyles, colors } from '../styles/theme';
import { API_URL } from '../apiConfig';

export default function UserRegisterForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        username: '', 
        displayName: '', 
        phone: '', 
        address: '', 
        password: '', 
        confirmPassword: '',
        location: { lat: '', lng: '' }
    });
    const [errors, setErrors] = useState({});

    const handleInputChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleLocationChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            location: { ...prev.location, [name]: value }
        }));
        setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.username.trim()) newErrors.username = 'Username is required.';
        if (!formData.displayName.trim()) newErrors.displayName = 'Display Name is required.';
        if (!formData.phone.trim()) newErrors.phone = 'Phone Number is required.';
        if (!formData.password) newErrors.password = 'Password is required.';
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';
        if (!String(formData.location.lat).trim()) newErrors.lat = 'Latitude is required.';
        if (!String(formData.location.lng).trim()) newErrors.lng = 'Longitude is required.';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/api/users`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    location: { 
                        lat: parseFloat(formData.location.lat) || 0, 
                        lng: parseFloat(formData.location.lng) || 0 
                    },
                    image: '/images/defaultUser.png'
                }),
            });

            if (response.ok) {
                router.replace('/login');
            } else {
                const errorData = await response.json().catch(() => ({}));
                if (errorData.error?.message === 'Username already exists.') {
                    setErrors({ username: 'This username is already taken.' });
                } else {
                    setErrors({ submit: 'Registration failed. Please try again.' });
                }
            }
        } catch (error) {
            console.error('Error:', error);
            setErrors({ submit: 'Could not connect to the server.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <View>
            {errors.submit ? <Text style={globalStyles.errorText}>{errors.submit}</Text> : null}

            <View>
                <Text style={globalStyles.inputLabel}>Username</Text>
                <TextInput
                    style={[globalStyles.input, errors.username && { borderColor: colors.danger }]}
                    placeholder="UserName"
                    placeholderTextColor={colors.textMuted}
                    value={formData.username}
                    onChangeText={(text) => handleInputChange('username', text)}
                    autoCapitalize="none"
                />
            </View>

            <View>
                <Text style={globalStyles.inputLabel}>Display Name</Text>
                <TextInput
                    style={[globalStyles.input, errors.displayName && { borderColor: colors.danger }]}
                    placeholder="Full Name"
                    placeholderTextColor={colors.textMuted}
                    value={formData.displayName}
                    onChangeText={(text) => handleInputChange('displayName', text)}
                />
            </View>

            <View>
                <Text style={globalStyles.inputLabel}>Phone Number</Text>
                <TextInput
                    style={[globalStyles.input, errors.phone && { borderColor: colors.danger }]}
                    placeholder="05X-XXXXXXX"
                    placeholderTextColor={colors.textMuted}
                    keyboardType="phone-pad"
                    value={formData.phone}
                    onChangeText={(text) => handleInputChange('phone', text)}
                />
            </View>

            <View>
                <Text style={globalStyles.inputLabel}>Address</Text>
                <TextInput
                    style={globalStyles.input}
                    placeholder="Address"
                    placeholderTextColor={colors.textMuted}
                    value={formData.address}
                    onChangeText={(text) => handleInputChange('address', text)}
                />
            </View>

            <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16 }}>
                <View style={{ flex: 1 }}>
                    <Text style={globalStyles.inputLabel}>Latitude</Text>
                    <TextInput
                        style={[globalStyles.input, { marginBottom: 0 }, errors.lat && { borderColor: colors.danger }]}
                        placeholder="e.g. 32.0853"
                        placeholderTextColor={colors.textMuted}
                        keyboardType="numeric"
                        value={formData.location.lat}
                        onChangeText={(text) => handleLocationChange('lat', text)}
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={globalStyles.inputLabel}>Longitude</Text>
                    <TextInput
                        style={[globalStyles.input, { marginBottom: 0 }, errors.lng && { borderColor: colors.danger }]}
                        placeholder="e.g. 34.7818"
                        placeholderTextColor={colors.textMuted}
                        keyboardType="numeric"
                        value={formData.location.lng}
                        onChangeText={(text) => handleLocationChange('lng', text)}
                    />
                </View>
            </View>

            <View>
                <Text style={globalStyles.inputLabel}>Password</Text>
                <TextInput
                    style={[globalStyles.input, errors.password && { borderColor: colors.danger }]}
                    placeholder="Password"
                    placeholderTextColor={colors.textMuted}
                    value={formData.password}
                    onChangeText={(text) => handleInputChange('password', text)}
                    secureTextEntry
                />
            </View>

            <View>
                <Text style={globalStyles.inputLabel}>Confirm Password</Text>
                <TextInput
                    style={[globalStyles.input, errors.confirmPassword && { borderColor: colors.danger }]}
                    placeholder="Re-enter your password"
                    placeholderTextColor={colors.textMuted}
                    value={formData.confirmPassword}
                    onChangeText={(text) => handleInputChange('confirmPassword', text)}
                    secureTextEntry
                />
            </View>

            <TouchableOpacity 
                style={[globalStyles.btnPrimary, loading && { opacity: 0.7 }]}
                onPress={handleSubmit}
                disabled={loading}
            >
                {loading ? <ActivityIndicator color={colors.primary} /> : <Text style={globalStyles.btnPrimaryText}>Register</Text>}
            </TouchableOpacity>
        </View>
    );
}