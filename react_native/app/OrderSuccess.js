import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { OrderSuccessStyles } from '../styles/OrderSuccessStyles';
import { useTheme } from '../context/ThemeContext';

export default function OrderSuccess() {
    const router = useRouter();
    const { colors } = useTheme();
    const styles = OrderSuccessStyles(colors);

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.emoji}>🛵</Text>
                
                <Text style={styles.title}>Yay! Order Placed!</Text>
                
                <Text style={styles.subtitle}>
                    Your order has been sent to the kitchen and is being prepared. 
                    Get ready for some delicious food!
                </Text>
                
                <TouchableOpacity 
                    style={styles.button}
                    onPress={() => router.replace('/')}
                >
                    <Text style={styles.buttonText}>Back to Home</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}