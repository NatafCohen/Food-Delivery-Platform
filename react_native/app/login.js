import React, { useState } from 'react';
import { 
    View, Text, TextInput, TouchableOpacity, 
    KeyboardAvoidingView, Platform, TouchableWithoutFeedback, 
    Keyboard, ActivityIndicator 
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { globalStyles, colors } from '../styles/theme';
import PasswordInput from '../components/PasswordInput';
import { Stack } from 'expo-router';

export default function LoginScreen() {
    const { login } = useAuth();
    const router = useRouter();

    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [isOwner, setIsOwner] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleInputChange = (name, value) => {
        setCredentials(prev => ({ ...prev, [name]: value }));
        setError('');
    };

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
                <View style={globalStyles.card}>
                    <Text style={globalStyles.title}>
                        {isOwner ? 'Owner Login' : 'User Login'}
                    </Text>

                    {error ? <Text style={globalStyles.errorText}>{error}</Text> : null}

                    <View style={{ flexDirection: 'row', gap: 10, marginBottom: 24 }}>
                        <TouchableOpacity 
                            style={[
                                globalStyles.btnSecondary, 
                                { flex: 1 }, 
                                !isOwner && { backgroundColor: colors.primary }
                            ]}
                            onPress={() => setIsOwner(false)}
                        >
                            <Text style={[
                                globalStyles.btnSecondaryText, 
                                !isOwner && { color: '#ffffff' }
                            ]}>User</Text>
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={[
                                globalStyles.btnSecondary, 
                                { flex: 1 }, 
                                isOwner && { backgroundColor: colors.primary }
                            ]}
                            onPress={() => setIsOwner(true)}
                        >
                            <Text style={[
                                globalStyles.btnSecondaryText, 
                                isOwner && { color: '#ffffff' }
                            ]}>Owner</Text>
                        </TouchableOpacity>
                    </View>

                    <View>
                        <Text style={globalStyles.inputLabel}>Username</Text>
                        <TextInput
                            style={globalStyles.input}
                            placeholder="Enter your username"
                            placeholderTextColor={colors.textMuted}
                            value={credentials.username}
                            onChangeText={(text) => handleInputChange('username', text)}
                            autoCapitalize="none"
                            editable={!loading}
                        />
                    </View>

                    <View>
                        <Text style={globalStyles.inputLabel}>Password</Text>
                        <PasswordInput
                            value={credentials.password}
                            onChangeText={(text) => handleInputChange('password', text)}
                            placeholder="Enter your password"
                            editable={!loading}
                        />
                    </View>

                    <TouchableOpacity 
                        style={[globalStyles.btnPrimary, loading && { opacity: 0.7 }]}
                        onPress={handleSubmit}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color={colors.primary} />
                        ) : (
                            <Text style={globalStyles.btnPrimaryText}>Login</Text>
                        )}
                    </TouchableOpacity>

                    <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 24 }}>
                        <Text style={{ color: colors.textMuted }}>New to Wolt? </Text>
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