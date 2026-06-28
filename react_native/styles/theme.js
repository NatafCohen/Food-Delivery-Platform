import { StyleSheet } from 'react-native';

export const colors = {
    background: '#ffffff',
    surface: '#ffffff',
    primary: '#00c2e8',
    text: '#212529',
    textMuted: '#6c757d',
    inputBg: '#ffffff',
    inputBorder: '#dcdcdc',
    btnPrimaryBg: '#00c2e8',
    btnPrimaryText: '#ffffff',
    btnSecondaryBg: '#e6f7fc',
    btnSecondaryText: '#008ba3', 
    danger: '#dc3545',
};

export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
        padding: 20,
    },
    card: {
        width: '100%',
        maxWidth: 400,
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 24,
        borderWidth: 1,
        borderColor: '#ebebeb',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.07,
        shadowRadius: 4,
        elevation: 2,
        alignSelf: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.primary,
        textAlign: 'center',
        marginBottom: 24,
    },
    input: {
        backgroundColor: colors.inputBg,
        borderColor: colors.inputBorder,
        borderWidth: 1,
        borderRadius: 50,
        paddingVertical: 12,
        paddingHorizontal: 20,
        color: colors.text,
        fontSize: 16,
        marginBottom: 16,
    },
    inputLabel: {
        color: colors.text,
        marginBottom: 8,
        fontSize: 14,
        fontWeight: '600',
        paddingLeft: 10,
    },
    btnPrimary: {
        backgroundColor: colors.btnPrimaryBg,
        borderRadius: 50,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 8,
    },
    btnPrimaryText: {
        color: colors.btnPrimaryText,
        fontSize: 16,
        fontWeight: 'bold',
    },
    btnSecondary: {
        backgroundColor: colors.btnSecondaryBg,
        borderRadius: 50,
        paddingVertical: 12,
        alignItems: 'center',
    },
    btnSecondaryText: {
        color: colors.btnSecondaryText,
        fontWeight: 'bold',
    },
    errorText: {
        color: colors.danger,
        textAlign: 'center',
        fontSize: 14,
        marginBottom: 16,
    }
});