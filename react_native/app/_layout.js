import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect , useContext} from 'react';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { ThemeProvider } from '../context/ThemeContext';
import { View, Text } from 'react-native';
import { CartProvider } from '../context/CartContext';

function RootLayoutNav() {
    const { token, isLoading, user } = useAuth();
    const segments = useSegments();
    const router = useRouter();

useEffect(() => {
    if (isLoading) return;

    if (token && user?.role === 'owner' && segments[0] !== 'owner-home') {
        const isOwnerAllowedRoute = 
            segments[0] === 'owner-home' || 
            segments[0] === 'ownerManagementPage';

        if (!isOwnerAllowedRoute) {
            router.replace('/owner-home');
        }
        return;
    }

    const isPublicRoute = 
        segments[0] === 'login' || 
        segments[0] === 'register' || 
        segments[0] === '(tabs)';

    if (!token && !isPublicRoute) {
        router.replace('/');
    } else if (token && (segments[0] === 'login' || segments[0] === 'register')) {
        if (user?.role === 'owner') {
            router.replace('/owner-home');
        } else {
            router.replace('/(tabs)');
        }
    }
}, [token, isLoading, segments, user]);


if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading...</Text> 
            </View>
        );
    }

    return (
        <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="login" options={{ title: 'Login' }} />
            <Stack.Screen name="register" options={{ title: 'Register' }} />
            <Stack.Screen name="owner-home" options={{ title: 'Manage' }} />
            <Stack.Screen name="OrderSuccess" options={{ headerShown: false }} />
            <Stack.Screen name="restaurant/[id]" options={{ title: 'Restaurant' }} />
            <Stack.Screen name="ownerManagementPage" options={{ headerShown: false, title: 'Edit Restaurant' }} />
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <CartProvider>
                    <RootLayoutNav />
                </CartProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}