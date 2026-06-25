import { Stack } from 'expo-router';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider } from '../context/ThemeContext';

export default function RootLayout() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <Stack>
                    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                    <Stack.Screen name="login" options={{ title: 'Login' }} />
                    <Stack.Screen name="register" options={{ title: 'Register' }} />
                    <Stack.Screen name="owner-home" options={{ title: 'Management' }} />
                    <Stack.Screen name="order-success" options={{ headerShown: false }} />
                    <Stack.Screen name="restaurant/[id]" options={{ title: 'Restaurant' }} />
                </Stack>
            </AuthProvider>
        </ThemeProvider>
    );
}