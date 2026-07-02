import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { entyStyles } from '../styles/entyStyles';
import { API_URL } from '../apiConfig';
import { validatePassword, validateLatitude, validateLongitude } from '../utils/validators';
import PasswordInput from './PasswordInput';
import { useTheme } from '../context/ThemeContext';

const ERRORCOLOR = '#dc3545';
// Pre-defined list of available restaurant categories
export const CATEGORIES = [
    { value: 'Italian', label: 'Italian 🍝' }, { value: 'Asian', label: 'Asian 🥢' },
    { value: 'Burgers', label: 'Burgers 🍔' }, { value: 'Cafe', label: 'Cafe & Bakery ☕' },
    { value: 'Desserts', label: 'Desserts 🍰' }, { value: 'Vegan', label: 'Vegan 🌱' },
    { value: 'Meat', label: 'Meat 🥩' }
];
// A two-step registration form specifically for new restaurant owners.
export default function OwnerRegisterForm() {
    const { colors } = useTheme();
    const styles = entyStyles(colors);
    const router = useRouter();
    // Tracks form progression (1 = Credentials, 2 = Restaurant Details)
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    // Centralized state for all registration data
    const [formData, setFormData] = useState({
        username: '', password: '', confirmPassword: '',
        restaurantName: '', restaurantAddress: '', location: { lat: '', lng: '' },
        openingHours: { open: '09:00', close: '22:00' }, categories: []
    });
    // Handles standard text inputs and performs real-time validation for required fields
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
    // Cleans coordinate inputs to ensure they are numeric and runs lat/lng specific validations
    const handleLocationChange = (name, value) => {
        const numericValue = value.replace(/[^0-9.-]/g, '');
        setFormData(prev => ({ ...prev, location: { ...prev.location, [name]: numericValue } }));
        
        let errorMsg = '';
        if (name === 'lat') errorMsg = validateLatitude(numericValue);
        if (name === 'lng') errorMsg = validateLongitude(numericValue);
        setErrors(prev => ({ ...prev, [name]: errorMsg }));
    };
    // Updates the opening and closing hours in the form state
    const handleOpeningHoursChange = (name, value) => {
        setFormData(prev => ({
            ...prev, openingHours: { ...prev.openingHours, [name]: value }
        }));
    };

    // Adds or removes a selected category from the formData array
    const handleCategoryToggle = (val) => {
        setFormData(prev => {
            const exists = prev.categories.includes(val);
            return { ...prev, categories: exists ? prev.categories.filter(c => c !== val) : [...prev.categories, val] };
        });
        setErrors(prev => ({ ...prev, categories: '' }));
    };
    // Ensures all account credentials are valid before proceeding to Step 2
    const validateStep1 = () => {
        const newErrors = {};
        if (!formData.username.trim()) newErrors.username = 'Username is required.';
        const passErr = validatePassword(formData.password);
        if (passErr) newErrors.password = passErr;
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    // Ensures all business details are filled correctly before submitting to the backend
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
    // Submits the complete payload to the server and handles success/error routing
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
                // Handle specific duplicate username error by kicking user back to Step 1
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
            {/* STEP 1: Account Credentials */}
            {step === 1 ? (
                <View style={{ gap: 16 }}>
                    <View>
                        <Text style={styles.inputLabel}>Username</Text>
                        <TextInput style={[styles.input, errors.username && { borderColor: ERRORCOLOR }]} placeholder= "UserName" value={formData.username} onChangeText={(t) => handleInputChange('username', t)} />
                        {errors.username && <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.username}</Text>}
                    </View>
                    <View>
                        <Text style={styles.inputLabel}>Password</Text>
                        <PasswordInput placeholder= "Enter password" value={formData.password} onChange={(t) => handleInputChange('password', t)} />
                        {errors.password ? <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.password}</Text> : null}
                    </View>
        
                    <View>
                        <Text style={styles.inputLabel}>Confirm Password</Text>
                        <PasswordInput placeholder= "Re-enter your password" value={formData.confirmPassword} onChange={(t) => handleInputChange('confirmPassword', t)} />
                        {errors.confirmPassword ? <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.confirmPassword}</Text> : null}
                    </View>
                    <TouchableOpacity style={styles.btnPrimary} onPress={() => { if (validateStep1()) setStep(2); }}>
                        <Text style={styles.btnPrimaryText}>Next: Setup Business</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={{ gap: 16 }}>
                    {/* STEP 2: Restaurant Business Details */}
                    <View style={{ backgroundColor: '#e3f2fd', padding: 15, borderRadius: 20 }}>
                        <Text style={{ color: '#0d47a1', fontWeight: 'bold' }}>💡 Important Note:</Text>
                        <Text style={{ color: '#0d47a1', fontSize: 12, marginTop: 5 }}>Restaurants with no menu items will not be visible to customers on the app.</Text>
                    </View>
                    <View>
                        <Text style={styles.inputLabel}>Restaurant Name</Text>
                        <TextInput style={[styles.input, errors.restaurantName && { borderColor: ERRORCOLOR }]} value={formData.restaurantName} onChangeText={(t) => handleInputChange('restaurantName', t)} />
                        {errors.restaurantName && <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.restaurantName}</Text>}
                    </View>
                    <View>
                        <Text style={styles.inputLabel}>Address</Text>
                        <TextInput style={[styles.input, errors.restaurantAddress && { borderColor: ERRORCOLOR }]} value={formData.restaurantAddress} onChangeText={(t) => handleInputChange('restaurantAddress', t)} />
                        {errors.restaurantAddress && <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.restaurantAddress}</Text>}
                    </View>
                    {/* Location Coordinates Row */}
                    <View style={{ flexDirection: 'row', gap: 10 }}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.inputLabel}>Latitude</Text>
                            <TextInput style={[styles.input, errors.lat && { borderColor: ERRORCOLOR }]} keyboardType="numeric" value={formData.location.lat} onChangeText={(t) => handleLocationChange('lat', t)} />
                            {errors.lat && <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.lat}</Text>}
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.inputLabel}>Longitude</Text>
                            <TextInput style={[styles.input, errors.lng && { borderColor: ERRORCOLOR }]} keyboardType="numeric" value={formData.location.lng} onChangeText={(t) => handleLocationChange('lng', t)} />
                            {errors.lng && <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.lng}</Text>}
                        </View>
                    </View>
                    {/* Operating Hours Row */}
                    <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16 }}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.inputLabel}>Opening Time</Text>
                            <TextInput
                                style={[styles.input, { marginBottom: 0 }]}
                                placeholder="09:00"
                                placeholderTextColor={colors.textMuted}
                                value={formData.openingHours.open}
                                onChangeText={(text) => handleOpeningHoursChange('open', text)}
                            />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.inputLabel}>Closing Time</Text>
                            <TextInput
                                style={[styles.input, { marginBottom: 0 }]}
                                placeholder="22:00"
                                placeholderTextColor={colors.textMuted}
                                value={formData.openingHours.close}
                                onChangeText={(text) => handleOpeningHoursChange('close', text)}
                            />
                        </View>
                    </View>
                    {/* Categories Selection Grid */}
                    <View>
                        <Text style={styles.inputLabel}>Categories</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                            {CATEGORIES.map(cat => (
                                <TouchableOpacity key={cat.value} onPress={() => handleCategoryToggle(cat.value)} style={{ padding: 8, borderWidth: 1, borderRadius: 20, borderColor: formData.categories.includes(cat.value) ? colors.primary : '#ccc', backgroundColor: formData.categories.includes(cat.value) ? colors.primary : 'transparent' }}>
                                    <Text style={{ color: formData.categories.includes(cat.value) ? '#fff' : colors.text }}>{cat.label}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        {errors.categories && <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10, marginTop: 4 }}>{errors.categories}</Text>}
                    </View>
                    {/* Action Buttons */}
                    <View style={{ flexDirection: 'row', gap: 10 }}>
                        <TouchableOpacity 
                            style={[styles.btnSecondary, { flex: 1 }]} 
                            onPress={() => setStep(1)}
                        >
                            <Text style={styles.btnSecondaryText}>Back</Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                            style={[styles.btnPrimary, { flex: 2, marginTop: 0 }, loading && { opacity: 0.7 }]} 
                            onPress={handleSubmit}
                            disabled={loading}
                        >
                            {loading ? <ActivityIndicator color={colors.primary} /> : <Text style={styles.btnPrimaryText}>Complete</Text>}
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </View>
    );
}