import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PasswordInputStyles } from '../styles/PasswordInputStyles';
import { useTheme } from '../context/ThemeContext';

// A password input component that allows users to toggle visibility of the password text
export default function PasswordInput({ value, onChange, placeholder, ...props }) {
    const [show, setShow] = useState(false);
    const { colors } = useTheme();
    const styles = PasswordInputStyles(colors);
     // Toggle the visibility of the password text when the eye icon is pressed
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
                <Ionicons name={show ? "eye-off" : "eye"} size={20} color = {colors.placeholder} />
            </TouchableOpacity>
        </View>
    );
}