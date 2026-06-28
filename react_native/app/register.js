import React, { useState } from 'react';
import { 
    View, Text, TouchableOpacity, KeyboardAvoidingView, 
    Platform, TouchableWithoutFeedback, Keyboard, ScrollView 
} from 'react-native';
import { useRouter } from 'expo-router';
import { globalStyles, colors } from '../styles/theme';
import UserRegisterForm from '../components/UserRegisterForm';
import OwnerRegisterForm from '../components/OwnerRegisterForm';

export default function RegisterScreen() {
    const router = useRouter();
    const [isOwner, setIsOwner] = useState(false);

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
                    <View style={globalStyles.card}>
                        <Text style={globalStyles.title}>
                            {isOwner ? 'Owner Register' : 'User Register'}
                        </Text>

                        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 24 }}>
                            <TouchableOpacity 
                                style={[globalStyles.btnSecondary, { flex: 1 }, !isOwner && { backgroundColor: colors.primary }]}
                                onPress={() => setIsOwner(false)}
                            >
                                <Text style={[globalStyles.btnSecondaryText, !isOwner && { color: '#121212' }]}>User</Text>
                            </TouchableOpacity>

                            <TouchableOpacity 
                                style={[globalStyles.btnSecondary, { flex: 1 }, isOwner && { backgroundColor: colors.primary }]}
                                onPress={() => setIsOwner(true)}
                            >
                                <Text style={[globalStyles.btnSecondaryText, isOwner && { color: '#121212' }]}>Owner</Text>
                            </TouchableOpacity>
                        </View>

                        {isOwner ? (
                            <OwnerRegisterForm />
                        ) : (
                            <UserRegisterForm />
                        )}

                        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 24 }}>
                            <Text style={{ color: colors.textMuted }}>Already have an account? </Text>
                            <TouchableOpacity onPress={() => router.push('/login')}>
                                <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Log in here</Text>
                            </TouchableOpacity>
                        </View>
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