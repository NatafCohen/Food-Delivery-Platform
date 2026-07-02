import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { entyStyles } from '../styles/entyStyles';
import { API_URL } from '../apiConfig';
import { validatePassword, validateLatitude, validateLongitude, validatePhone } from '../utils/validators';
import PasswordInput from './PasswordInput';
import { useTheme } from '../context/ThemeContext';
// Color constant for error messages
const ERRORCOLOR = '#dc3545';
// User registration form component for new users to create an account
export default function UserRegisterForm() {
    const { colors } = useTheme();
    const styles = entyStyles(colors);
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [formData, setFormData] = useState({
        username: '', displayName: '', phone: '', address: '', 
        password: '', confirmPassword: '', location: { lat: '', lng: '' }, image: '' 
    });

    // Handles input changes for text fields, updating form data and validating inputs
    const handleInputChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
        
        let errorMsg = '';
        if (['username', 'displayName', 'address'].includes(name) && !value.trim()) {
            errorMsg = 'This field is required.';
        }
        if (name === 'phone') errorMsg = validatePhone(value);
        if (name === 'password') errorMsg = validatePassword(value);
        if (name === 'confirmPassword' && value !== formData.password) errorMsg = 'Passwords do not match.';
        
        setErrors(prev => ({ ...prev, [name]: errorMsg }));
    };
    // Handles changes for latitude and longitude inputs, ensuring only numeric values are accepted and validating them
    const handleLocationChange = (name, value) => {
        const numericValue = value.replace(/[^0-9.-]/g, '');
        setFormData(prev => ({ ...prev, location: { ...prev.location, [name]: numericValue } }));
        
        let errorMsg = '';
        if (name === 'lat') errorMsg = validateLatitude(numericValue);
        if (name === 'lng') errorMsg = validateLongitude(numericValue);
        setErrors(prev => ({ ...prev, [name]: errorMsg }));
    };
    // Validates the entire form, checking for required fields, password match, and valid coordinates, updating error states accordingly
    const validateForm = () => {
        const newErrors = {};
        if (!formData.username.trim()) newErrors.username = 'Username is required.';
        if (!formData.displayName.trim()) newErrors.displayName = 'Display Name is required.';
        if (!formData.address.trim()) newErrors.address = 'Address is required.';
        const phoneErr = validatePhone(formData.phone); if (phoneErr) newErrors.phone = phoneErr;
        const passErr = validatePassword(formData.password); if (passErr) newErrors.password = passErr;
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';
        const latErr = validateLatitude(formData.location.lat); if (latErr) newErrors.lat = latErr;
        const lngErr = validateLongitude(formData.location.lng); if (lngErr) newErrors.lng = lngErr;

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    // Opens the image picker for the user to select a profile image, converting it to base64 and updating the form data
    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true, base64: true, quality: 0.7,
        });
        if (!result.canceled) {
            setFormData(prev => ({ ...prev, image: `data:image/jpeg;base64,${result.assets[0].base64}` }));
        }
    };
    // Handles form submission, validating the form and sending a POST request to the server to create a new user account, with error handling for network issues or server errors
    const handleSubmit = async () => {
        if (!validateForm()) return;
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/api/users`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, image: formData.image || '/images/defaultUser.png' })
            });

            if (response.ok) router.replace('/login');
            else Alert.alert('Error', 'Registration failed.');
        } catch (err) { Alert.alert('Error', 'Could not connect to server.'); } finally { setLoading(false); }
    };

    // Renders the user registration form with input fields for username, display name, phone, address, password, confirm password, and profile image upload, along with validation error messages and a submit button
    return (
        <View style={{ gap: 16, marginTop: 10 }}>
            {/* Username input field */}
            <View>
                <Text style={styles.inputLabel}>Username</Text>
                <TextInput style={[styles.input, errors.username && { borderColor: ERRORCOLOR }]} placeholder= "UserName" value={formData.username} onChangeText={(t) => handleInputChange('username', t)} />
                {errors.username ? <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.username}</Text> : null}
            </View>
            {/* User display name field */}
            <View>
                <Text style={styles.inputLabel}>Display Name</Text>
                <TextInput style={[styles.input, errors.displayName && { borderColor: ERRORCOLOR }]} placeholder= "Full Name" value={formData.displayName} onChangeText={(t) => handleInputChange('displayName', t)} />
                {errors.displayName ? <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.displayName}</Text> : null}
            </View>
            {/* Phone number input with numeric keypad */}
            <View>
                <Text style={styles.inputLabel}>Phone</Text>
                <TextInput style={[styles.input, errors.phone && { borderColor: ERRORCOLOR }]} placeholder= "05X-XXXXXXX" value={formData.phone} keyboardType="phone-pad" onChangeText={(t) => handleInputChange('phone', t)} />
                {errors.phone ? <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.phone}</Text> : null}
            </View>
            {/* Address input field */}
            <View>
                <Text style={styles.inputLabel}>Address</Text>
                <TextInput style={[styles.input, errors.address && { borderColor: ERRORCOLOR }]} value={formData.address} onChangeText={(t) => handleInputChange('address', t)} />
                {errors.address ? <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.address}</Text> : null}
            </View>
            {/* Latitude and Longitude coordinate inputs */}
            <View style={{ flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                    <Text style={styles.inputLabel}>Latitude</Text>
                    <TextInput style={[styles.input, errors.lat && { borderColor: ERRORCOLOR }]} keyboardType="numeric" value={formData.location.lat} onChangeText={(t) => handleLocationChange('lat', t)} />
                    {errors.lat ? <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.lat}</Text> : null}
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.inputLabel}>Longitude</Text>
                    <TextInput style={[styles.input, errors.lng && { borderColor: ERRORCOLOR }]} keyboardType="numeric" value={formData.location.lng} onChangeText={(t) => handleLocationChange('lng', t)} />
                    {errors.lng ? <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.lng}</Text> : null}
                </View>
            </View>
            {/* Password input field */}
            <View>
                <Text style={styles.inputLabel}>Password</Text>
                <PasswordInput placeholder= "Enter password" value={formData.password} onChange={(t) => handleInputChange('password', t)} />
                {errors.password ? <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.password}</Text> : null}
            </View>
            {/* Password confirmation field */}
            <View>
                <Text style={styles.inputLabel}>Confirm Password</Text>
                <PasswordInput placeholder= "Re-enter your password" value={formData.confirmPassword} onChange={(t) => handleInputChange('confirmPassword', t)} />
                {errors.confirmPassword ? <Text style={{ color: ERRORCOLOR, fontSize: 12, marginLeft: 10 }}>{errors.confirmPassword}</Text> : null}
            </View>
            {/* Button to trigger image selection from device gallery */}
            <TouchableOpacity style={[styles.btnSecondary, { alignSelf: 'center', marginVertical: 10 }]} onPress={pickImage}>
                <Text style={styles.btnSecondaryText}>{formData.image ? '📷 Image Selected' : '📷 Upload Profile Image'}</Text>
            </TouchableOpacity>
            {/* Main registration submit button with loading state */}
            <TouchableOpacity style={[styles.btnPrimary, loading && { opacity: 0.7 }]} onPress={handleSubmit} disabled={loading}>
                {loading ? <ActivityIndicator color={colors.primary} /> : <Text style={styles.btnPrimaryText}>Register</Text>}
            </TouchableOpacity>
        </View>
    );
}