import React, { useState } from 'react';
import { 
    View, Text, TextInput, TouchableOpacity, 
    KeyboardAvoidingView, Platform, TouchableWithoutFeedback, 
    Keyboard, ActivityIndicator 
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { entyStyles } from '../styles/entyStyles';
import PasswordInput from '../components/PasswordInput';
import { Stack } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

// Handles user/owner login, including credential validation and navigation based on user role.
export default function LoginScreen() {
    const { login } = useAuth();
    const router = useRouter();
    const { colors } = useTheme();
    const styles = entyStyles(colors);
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [isOwner, setIsOwner] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Updates local state on input change and clears any previous error messages
    const handleInputChange = (name, value) => {
        setCredentials(prev => ({ ...prev, [name]: value }));
        setError('');
    };

    // Validates inputs, triggers the authentication service, and routes users to the appropriate home screen
    const handleSubmit = async () => {
        Keyboard.dismiss(); 
        
        if (!credentials.username.trim() || !credentials.password) {
            setError("Please enter both username and password.");
            return;
        }

        setLoading(true);
        setError('');

        const result = await login(credentials.username, credentials.password, isOwner ? 'owner' : 'user');
        
        setLoading(false);
        if (result.success) {
            router.replace(isOwner ? '/owner-home' : '/(tabs)');
        } else {
            setError(result.error || "Login failed. Please check your credentials.");
        }
    };
    // Renders the login form, toggles between user and owner login, and provides navigation to the registration page
    const content = (
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={
                Platform.OS === 'ios'
                    ? 'padding'
                    : Platform.OS === 'android'
                    ? 'height'
                    : undefined
                }
                keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
            >
                <View style={styles.card}>
                    <Text style={styles.title}>
                        {isOwner ? 'Owner Login' : 'User Login'}
                    </Text>

                    {error ? <Text style={styles.errorText}>{error}</Text> : null}
                    {/* Role toggle between standard User and Restaurant Owner */}
                    <View style={{ flexDirection: 'row', gap: 10, marginBottom: 24 }}>
                        <TouchableOpacity 
                            style={[
                                styles.btnSecondary, 
                                { flex: 1 }, 
                                !isOwner && { backgroundColor: colors.primary }
                            ]}
                            onPress={() => setIsOwner(false)}
                        >
                            <Text style={[
                                styles.btnSecondaryText, 
                                !isOwner && { color: '#ffffff' }
                            ]}>User</Text>
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={[
                                styles.btnSecondary, 
                                { flex: 1 }, 
                                isOwner && { backgroundColor: colors.primary }
                            ]}
                            onPress={() => setIsOwner(true)}
                        >
                            <Text style={[
                                styles.btnSecondaryText, 
                                isOwner && { color: '#ffffff' }
                            ]}>Owner</Text>
                        </TouchableOpacity>
                    </View>

                    <View>
                        <Text style={styles.inputLabel}>Username</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your username"
                            placeholderTextColor={colors.textMuted}
                            value={credentials.username}
                            onChangeText={(text) => handleInputChange('username', text)}
                            autoCapitalize="none"
                            editable={!loading}
                        />
                    </View>

                    <View>
                        <Text style={styles.inputLabel}>Password</Text>
                        <PasswordInput
                            value={credentials.password}
                            onChangeText={(text) => handleInputChange('password', text)}
                            placeholder="Enter your password"
                            editable={!loading}
                        />
                    </View>
                    {/* Login action button with loading state */}
                    <TouchableOpacity 
                        style={[styles.btnPrimary, loading && { opacity: 0.7 }]}
                        onPress={handleSubmit}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color={colors.primary} />
                        ) : (
                            <Text style={styles.btnPrimaryText}>Login</Text>
                        )}
                    </TouchableOpacity>

                    <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 24 }}>
                        <Text style={{ color: colors.text }}>New to Wolt? </Text>
                        <TouchableOpacity onPress={() => router.push('/register')}>
                            <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Create an account</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
    )

    return (
        <>
            <Stack.Screen 
                options={{ 
                    title: 'Login', 
                    headerBackTitle: 'Back' 
                }} 
            />
            {/* TouchableWithoutFeedback allows dismissing the keyboard by tapping outside inputs */}
            {Platform.OS === 'web' ? (
                content
            ) : (
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    {content}
                </TouchableWithoutFeedback>
            )}
        </>
    );
}