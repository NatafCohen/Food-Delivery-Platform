import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PasswordInputStyles as styles } from '../styles/PasswordInputStyles';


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