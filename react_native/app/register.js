import React, { useState } from 'react';
import { 
    View, Text, TouchableOpacity, KeyboardAvoidingView, 
    Platform, TouchableWithoutFeedback, Keyboard, ScrollView 
} from 'react-native';
import { useRouter } from 'expo-router';
import { entyStyles } from '../styles/entyStyles';
import UserRegisterForm from '../components/UserRegisterForm';
import OwnerRegisterForm from '../components/OwnerRegisterForm';
import { useTheme } from '../context/ThemeContext';

// Handles user registration, allowing users to switch between standard User and Restaurant Owner forms.
export default function RegisterScreen() {
    const { colors } = useTheme();
    const styles = entyStyles(colors);
    const router = useRouter();
    const [isOwner, setIsOwner] = useState(false);

    // Main registration content wrapped in a KeyboardAvoidingView to ensure visibility when typing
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
                <ScrollView 
                    contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}
                    keyboardShouldPersistTaps="handled"    
                >
                    <View style={styles.card}>
                        <Text style={styles.title}>
                            {isOwner ? 'Owner Register' : 'User Register'}
                        </Text>
                        {/* Role selection buttons to toggle between User and Owner registration */}
                        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 10 }}>
                            <TouchableOpacity 
                                style={[styles.btnSecondary, { flex: 1 }, !isOwner && { backgroundColor: colors.primary }]}
                                onPress={() => setIsOwner(false)}
                            >
                                <Text style={[styles.btnSecondaryText, !isOwner && { color: '#121212' }]}>User</Text>
                            </TouchableOpacity>

                            <TouchableOpacity 
                                style={[styles.btnSecondary, { flex: 1 }, isOwner && { backgroundColor: colors.primary }]}
                                onPress={() => setIsOwner(true)}
                            >
                                <Text style={[styles.btnSecondaryText, isOwner && { color: '#121212' }]}>Owner</Text>
                            </TouchableOpacity>
                        </View>
                        {/* Redirect to login if the user already has an account */}
                        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 10 }}>
                            <Text style={{ color: colors.text }}>Already have an account? </Text>
                            <TouchableOpacity onPress={() => router.push('/login')}>
                                <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Log in here</Text>
                            </TouchableOpacity>
                        </View>
                        {/* Conditional rendering based on selected registration type */}
                        {isOwner ? (
                            <OwnerRegisterForm />
                        ) : (
                            <UserRegisterForm />
                        )}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
    )
    
    return Platform.OS === 'web' ? (
        content
    ) : (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        {content}
    </TouchableWithoutFeedback>
    );
}