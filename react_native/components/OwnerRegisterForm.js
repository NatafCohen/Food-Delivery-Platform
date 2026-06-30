import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { globalStyles, colors } from '../styles/theme';
import { API_URL } from '../apiConfig';
import { validatePassword, validateLatitude, validateLongitude } from '../utils/validators';
import PasswordInput from './PasswordInput';

export const CATEGORIES = [
    { value: 'Italian', label: 'Italian 🍝' }, { value: 'Asian', label: 'Asian 🥢' },
    { value: 'Burgers', label: 'Burgers 🍔' }, { value: 'Cafe', label: 'Cafe & Bakery ☕' },
    { value: 'Desserts', label: 'Desserts 🍰' }, { value: 'Vegan', label: 'Vegan 🌱' },
    { value: 'Meat', label: 'Meat 🥩' }
];

export default function OwnerRegisterForm() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [formData, setFormData] = useState({
        username: '', password: '', confirmPassword: '',
        restaurantName: '', restaurantAddress: '', location: { lat: '', lng: '' },
        openingHours: { open: '09:00', close: '22:00' }, categories: []
    });

    const handleInputChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
        
        let errorMsg = '';
        if (['username', 'restaurantAddress', 'restaurantName'].includes(name) && !value.trim()) {
            errorMsg = 'This field is required.';
        }
        if (name === 'password') errorMsg = validatePassword(value);
        if (name === 'confirmPassword' && value !== formData.password) errorMsg = 'Passwords do not match.';
        
        setErrors(prev => ({ ...prev, [name]: errorMsg }));
    };

    const handleLocationChange = (name, value) => {
        const numericValue = value.replace(/[^0-9.-]/g, '');
        setFormData(prev => ({ ...prev, location: { ...prev.location, [name]: numericValue } }));
        
        let errorMsg = '';
        if (name === 'lat') errorMsg = validateLatitude(numericValue);
        if (name === 'lng') errorMsg = validateLongitude(numericValue);
        setErrors(prev => ({ ...prev, [name]: errorMsg }));
    };

    const handleOpeningHoursChange = (name, value) => {
        setFormData(prev => ({
            ...prev, openingHours: { ...prev.openingHours, [name]: value }
        }));
    };

    const handleCategoryToggle = (val) => {
        setFormData(prev => {
            const exists = prev.categories.includes(val);
            return { ...prev, categories: exists ? prev.categories.filter(c => c !== val) : [...prev.categories, val] };
        });
        setErrors(prev => ({ ...prev, categories: '' }));
    };

    const validateStep1 = () => {
        const newErrors = {};
        if (!formData.username.trim()) newErrors.username = 'Username is required.';
        const passErr = validatePassword(formData.password);
        if (passErr) newErrors.password = passErr;
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateStep2 = () => {
        const newErrors = {};
        if (!formData.restaurantName.trim()) newErrors.restaurantName = 'Restaurant Name is required.';
        if (!formData.restaurantAddress.trim()) newErrors.restaurantAddress = 'Restaurant Address is required.';

        const latErr = validateLatitude(formData.location.lat);
        if (latErr) newErrors.lat = latErr;

        const lngErr = validateLongitude(formData.location.lng);
        if (lngErr) newErrors.lng = lngErr;

        if (formData.categories.length === 0) newErrors.categories = 'At least one category is required.';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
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
                    location: { lat: parseFloat(formData.location.lat), lng: parseFloat(formData.location.lng) },
                    openingHours: formData.openingHours, 
                    categories: formData.categories,
                    restaurantImage: '/images/defaultRestaurant.png'
                })
            });
            if (response.ok) router.replace('/login');
            else {
                const data = await response.json().catch(() => ({}));
                console.log("Server Error Data:", data);
                if (data.error?.message === 'Username already exists.') {
                    setStep(1);
                    setErrors({ username: 'This username is already taken.' });
                } else {
                    const errorMessage = data.error?.message || data.message || JSON.stringify(data) || 'Registration failed.';
                    if (Platform.OS === 'web') {
                        window.alert(`Error: ${errorMessage}`);
                    } else {
                        Alert.alert('Error', errorMessage);
                    }
                }
            }
        } catch (err) { Alert.alert('Error', 'Could not connect to the server.'); } 
        finally { setLoading(false); }
    };

    const hourOptions = Array.from({ length: 24 }, (_, i) => ({ label: i.toString().padStart(2, '0'), value: i }));
    const minuteOptions = Array.from({ length: 60 }, (_, i) => ({ label: i.toString().padStart(2, '0'), value: i }));

    return (
        <View style={{ gap: 16, marginTop: 10 }}>
            {step === 1 ? (
                <View style={{ gap: 16 }}>
                    <View>
                        <Text style={globalStyles.inputLabel}>Username</Text>
                        <TextInput style={[globalStyles.input, errors.username && { borderColor: colors.danger }]} value={formData.username} onChangeText={(t) => handleInputChange('username', t)} />
                        {errors.username && <Text style={{ color: colors.danger, fontSize: 12, marginLeft: 10 }}>{errors.username}</Text>}
                    </View>
                    <View>
                        <Text style={globalStyles.inputLabel}>Password</Text>
                        <PasswordInput value={formData.password} onChange={(t) => handleInputChange('password', t)} />
                        {errors.password ? <Text style={{ color: colors.danger, fontSize: 12, marginLeft: 10 }}>{errors.password}</Text> : null}
                    </View>
        
                    <View>
                        <Text style={globalStyles.inputLabel}>Confirm Password</Text>
                        <PasswordInput value={formData.confirmPassword} onChange={(t) => handleInputChange('confirmPassword', t)} />
                        {errors.confirmPassword ? <Text style={{ color: colors.danger, fontSize: 12, marginLeft: 10 }}>{errors.confirmPassword}</Text> : null}
                    </View>
                    <TouchableOpacity style={globalStyles.btnPrimary} onPress={() => { if (validateStep1()) setStep(2); }}>
                        <Text style={globalStyles.btnPrimaryText}>Next: Setup Business</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={{ gap: 16 }}>
                    <View style={{ backgroundColor: '#e3f2fd', padding: 15, borderRadius: 10 }}>
                        <Text style={{ color: '#0d47a1', fontWeight: 'bold' }}>💡 Important Note:</Text>
                        <Text style={{ color: '#0d47a1', fontSize: 12, marginTop: 5 }}>Restaurants with no menu items will not be visible to customers on the app.</Text>
                    </View>
                    <View>
                        <Text style={globalStyles.inputLabel}>Restaurant Name</Text>
                        <TextInput style={[globalStyles.input, errors.restaurantName && { borderColor: colors.danger }]} value={formData.restaurantName} onChangeText={(t) => handleInputChange('restaurantName', t)} />
                        {errors.restaurantName && <Text style={{ color: colors.danger, fontSize: 12, marginLeft: 10 }}>{errors.restaurantName}</Text>}
                    </View>
                    <View>
                        <Text style={globalStyles.inputLabel}>Address</Text>
                        <TextInput style={[globalStyles.input, errors.restaurantAddress && { borderColor: colors.danger }]} value={formData.restaurantAddress} onChangeText={(t) => handleInputChange('restaurantAddress', t)} />
                        {errors.restaurantAddress && <Text style={{ color: colors.danger, fontSize: 12, marginLeft: 10 }}>{errors.restaurantAddress}</Text>}
                    </View>
                    <View style={{ flexDirection: 'row', gap: 10 }}>
                        <View style={{ flex: 1 }}>
                            <Text style={globalStyles.inputLabel}>Latitude</Text>
                            <TextInput style={[globalStyles.input, errors.lat && { borderColor: colors.danger }]} keyboardType="numeric" value={formData.location.lat} onChangeText={(t) => handleLocationChange('lat', t)} />
                            {errors.lat && <Text style={{ color: colors.danger, fontSize: 12, marginLeft: 10 }}>{errors.lat}</Text>}
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={globalStyles.inputLabel}>Longitude</Text>
                            <TextInput style={[globalStyles.input, errors.lng && { borderColor: colors.danger }]} keyboardType="numeric" value={formData.location.lng} onChangeText={(t) => handleLocationChange('lng', t)} />
                            {errors.lng && <Text style={{ color: colors.danger, fontSize: 12, marginLeft: 10 }}>{errors.lng}</Text>}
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
                    <View>
                        <Text style={globalStyles.inputLabel}>Categories</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                            {CATEGORIES.map(cat => (
                                <TouchableOpacity key={cat.value} onPress={() => handleCategoryToggle(cat.value)} style={{ padding: 8, borderWidth: 1, borderRadius: 8, borderColor: formData.categories.includes(cat.value) ? colors.primary : '#ccc', backgroundColor: formData.categories.includes(cat.value) ? colors.primary : 'transparent' }}>
                                    <Text style={{ color: formData.categories.includes(cat.value) ? '#fff' : colors.text }}>{cat.label}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        {errors.categories && <Text style={{ color: colors.danger, fontSize: 12, marginLeft: 10, marginTop: 4 }}>{errors.categories}</Text>}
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