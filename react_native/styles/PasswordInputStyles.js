import { StyleSheet } from 'react-native';

export const PasswordInputStyles = (colors) => StyleSheet.create({
    container: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        borderWidth: 1, 
        borderColor: colors.inputBorder, 
        borderRadius: 50, 
        marginBottom: 15,
        backgroundColor: colors.inputBg
    },
    input: { 
        flex: 1, 
        padding: 12,
        color: colors.text
    },
    icon: { 
        padding: 10 
    }
});