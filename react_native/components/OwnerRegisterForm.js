import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { globalStyles, colors } from '../styles/theme';
import { API_URL } from '../apiConfig';

export const CATEGORIES = [
    { value: 'Italian', label: 'Italian 🍝' },
    { value: 'Asian', label: 'Asian 🥢' },
    { value: 'Burgers', label: 'Burgers 🍔' },
    { value: 'Cafe', label: 'Cafe & Bakery ☕' },
    { value: 'Desserts', label: 'Desserts 🍰' },
    { value: 'Vegan', label: 'Vegan 🌱' },
    { value: 'Meat', label: 'Meat 🥩' }
];

export default function OwnerRegisterForm() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        username: '', password: '', confirmPassword: '',
        restaurantName: '', restaurantAddress: '',
        location: { lat: '', lng: '' },
        openingHours: { open: '09:00', close: '22:00' },
        categories: []
    });
    const [errors, setErrors] = useState({});

    const handleInputChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleLocationChange = (name, value) => {
        setFormData(prev => ({
            ...prev, location: { ...prev.location, [name]: value }
        }));
    };

    const handleOpeningHoursChange = (name, value) => {
        setFormData(prev => ({
            ...prev, openingHours: { ...prev.openingHours, [name]: value }
        }));
    };

    const handleCategoryToggle = (categoryValue) => {
        setFormData(prev => {
            const categories = prev.categories.includes(categoryValue)
                ? prev.categories.filter(c => c !== categoryValue)
                : [...prev.categories, categoryValue];
            
            setErrors(prevErrors => ({ ...prevErrors, categories: '' }));
            return { ...prev, categories };
        });
    };

    const validateStep1 = () => {
        const step1Errors = {};
        if (!formData.username.trim()) step1Errors.username = 'Username is required.';
        if (!formData.password) step1Errors.password = 'Password is required.';
        if (formData.password !== formData.confirmPassword) step1Errors.confirmPassword = 'Passwords do not match.';
        
        setErrors(step1Errors);
        return Object.keys(step1Errors).length === 0;
    };

    const validateStep2 = () => {
        const step2Errors = {};
        if (!formData.restaurantName.trim()) step2Errors.restaurantName = 'Restaurant Name is required.';
        if (!formData.restaurantAddress.trim()) step2Errors.restaurantAddress = 'Address is required.';
        if (!String(formData.location.lat).trim()) step2Errors.lat = 'Required';
        if (!String(formData.location.lng).trim()) step2Errors.lng = 'Required';
        if (formData.categories.length === 0) step2Errors.categories = 'Please select at least one category.';
        
        setErrors(step2Errors);
        return Object.keys(step2Errors).length === 0;
    };

    const handleNext = () => {
        if (validateStep1()) setStep(2);
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaType.Images,
            allowsEditing: true,
            base64: true,
            quality: 0.7,
        });

        if (!result.canceled) {
            const base64 = result.assets[0].base64;
            setFormData(prev => ({
                ...prev,
                image: `data:image/jpeg;base64,${base64}`
            }));
        }
    };


    const handleSubmit = async () => {
        if (!validateStep2()) return;
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/api/owners`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: formData.username,
                    password: formData.password,
                    confirmPassword: formData.confirmPassword,
                    restaurantName: formData.restaurantName,
                    restaurantAddress: formData.restaurantAddress,
                    location: {
                        lat: parseFloat(formData.location.lat) || 0,
                        lng: parseFloat(formData.location.lng) || 0
                    },
                    openingHours: formData.openingHours,
                    categories: formData.categories,
                    image: formData.image || '/images/defaultRestaurant.png'
                }),
            });

            if (response.ok) {
                router.replace('/login');
            } else {
                const errorData = await response.json().catch(() => ({}));
                if (errorData.error?.message === 'Username already exists.') {
                    setErrors({ submit: 'This username is already taken. Go back to change it.' });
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
            {/* ProgressBar */}
            <View style={{ height: 6, backgroundColor: colors.btnSecondaryBg, borderRadius: 10, marginBottom: 24, overflow: 'hidden' }}>
                <View style={{ height: '100%', width: step === 1 ? '50%' : '100%', backgroundColor: colors.primary }} />
            </View>

            {errors.submit ? <Text style={globalStyles.errorText}>{errors.submit}</Text> : null}

            {step === 1 ? (
                /* STEP 1: Account Details */
                <View>
                    <Text style={[globalStyles.title, { fontSize: 20, marginBottom: 16 }]}>Account Details</Text>
                    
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
                        {errors.confirmPassword ? <Text style={{ color: colors.danger, fontSize: 12, top: -10, left: 10 }}>{errors.confirmPassword}</Text> : null}
                    </View>

                    <TouchableOpacity style={globalStyles.btnPrimary} onPress={handleNext}>
                        <Text style={globalStyles.btnPrimaryText}>Next: Business Details</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                /* STEP 2: Restaurant Details */
                <View>
                    <Text style={[globalStyles.title, { fontSize: 20, marginBottom: 16 }]}>Setup Your Business</Text>

                    <View>
                        <Text style={globalStyles.inputLabel}>Restaurant Name</Text>
                        <TextInput
                            style={[globalStyles.input, errors.restaurantName && { borderColor: colors.danger }]}
                            placeholder="Restaurant Name"
                            placeholderTextColor={colors.textMuted}
                            value={formData.restaurantName}
                            onChangeText={(text) => handleInputChange('restaurantName', text)}
                        />
                    </View>

                    <View>
                        <Text style={globalStyles.inputLabel}>Address</Text>
                        <TextInput
                            style={[globalStyles.input, errors.restaurantAddress && { borderColor: colors.danger }]}
                            placeholder="Restaurant Address"
                            placeholderTextColor={colors.textMuted}
                            value={formData.restaurantAddress}
                            onChangeText={(text) => handleInputChange('restaurantAddress', text)}
                        />
                    </View>

                    {/* Location Row */}
                    <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16 }}>
                        <View style={{ flex: 1 }}>
                            <Text style={globalStyles.inputLabel}>Latitude</Text>
                            <TextInput
                                style={[globalStyles.input, { marginBottom: 0 }, errors.lat && { borderColor: colors.danger }]}
                                placeholder="32.0853"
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
                                placeholder="34.7818"
                                placeholderTextColor={colors.textMuted}
                                keyboardType="numeric"
                                value={formData.location.lng}
                                onChangeText={(text) => handleLocationChange('lng', text)}
                            />
                        </View>
                    </View>

                    {/* Hours Row */}
                    <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16 }}>
                        <View style={{ flex: 1 }}>
                            <Text style={globalStyles.inputLabel}>Opening Time</Text>
                            <TextInput
                                style={[globalStyles.input, { marginBottom: 0 }]}
                                placeholder="09:00"
                                placeholderTextColor={colors.textMuted}
                                value={formData.openingHours.open}
                                onChangeText={(text) => handleOpeningHoursChange('open', text)}
                            />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={globalStyles.inputLabel}>Closing Time</Text>
                            <TextInput
                                style={[globalStyles.input, { marginBottom: 0 }]}
                                placeholder="22:00"
                                placeholderTextColor={colors.textMuted}
                                value={formData.openingHours.close}
                                onChangeText={(text) => handleOpeningHoursChange('close', text)}
                            />
                        </View>
                    </View>

                    {/* Categories Grid */}
                    <View style={{ marginBottom: 24 }}>
                        <Text style={globalStyles.inputLabel}>Categories</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                            {CATEGORIES.map(cat => {
                                const isSelected = formData.categories.includes(cat.value);
                                return (
                                    <TouchableOpacity 
                                        key={cat.value}
                                        onPress={() => handleCategoryToggle(cat.value)}
                                        style={{
                                            paddingVertical: 8,
                                            paddingHorizontal: 12,
                                            borderRadius: 20,
                                            backgroundColor: isSelected ? colors.primary : colors.btnSecondaryBg,
                                            borderWidth: 1,
                                            borderColor: isSelected ? colors.primary : 'rgba(255,255,255,0.1)'
                                        }}
                                    >
                                        <Text style={{ color: isSelected ? '#121212' : colors.textMuted, fontWeight: 'bold' }}>
                                            {cat.label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                        {errors.categories ? <Text style={{ color: colors.danger, fontSize: 12, marginTop: 4 }}>{errors.categories}</Text> : null}
                    </View>

                    {/* Action Buttons */}
                    <View style={{ flexDirection: 'row', gap: 10 }}>
                        <TouchableOpacity 
                            style={[globalStyles.btnSecondary, { flex: 1 }]} 
                            onPress={() => setStep(1)}
                        >
                            <Text style={globalStyles.btnSecondaryText}>Back</Text>
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={[globalStyles.btnPrimary, { flex: 2, marginTop: 0 }, loading && { opacity: 0.7 }]} 
                            onPress={handleSubmit}
                            disabled={loading}
                        >
                            {loading ? <ActivityIndicator color={colors.primary} /> : <Text style={globalStyles.btnPrimaryText}>Complete</Text>}
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </View>
    );
}