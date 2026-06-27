import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function PasswordInput({ value, onChange, placeholder, ...props }) {
    const [show, setShow] = useState(false);

    return (
        <View style={styles.container}>
            <TextInput 
                style={styles.input}
                value={value}
                onChangeText={onChange}
                placeholder={placeholder}
                secureTextEntry={!show}
                {...props}
            />
            <TouchableOpacity onPress={() => setShow(!show)} style={styles.icon}>
                <Ionicons name={show ? "eye-off" : "eye"} size={20} color="#888" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, marginBottom: 15 },
    input: { flex: 1, padding: 12 },
    icon: { padding: 10 }
});