import { StyleSheet } from 'react-native';

export const PasswordInputStyles = StyleSheet.create({
    container: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        borderWidth: 1, 
        borderColor: '#ccc', 
        borderRadius: 8, 
        marginBottom: 15 
    },
    input: { 
        flex: 1, 
        padding: 12 
    },
    icon: { 
        padding: 10 
    }
});