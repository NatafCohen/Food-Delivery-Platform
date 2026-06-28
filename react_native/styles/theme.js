import { StyleSheet } from 'react-native';

// parallel to Dark Mode
export const colors = {
    background: '#121212',
    surface: '#1e1e1e',
    primary: '#00c2e8',
    text: '#e0f7fa',
    textMuted: '#888888',
    inputBg: '#1e1e1e',
    inputBorder: '#333333',
    btnPrimaryBg: '#1a1a1a',
    btnPrimaryText: '#00c2e8',
    btnSecondaryBg: '#2a2a2a',
    danger: '#ff4d4d',
};

export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
        padding: 20,
    },
    // parallel to custom-app-card 
    card: {
        width: '100%',
        maxWidth: 400,
        backgroundColor: 'rgba(30, 30, 30, 0.7)',
        borderRadius: 24,
        padding: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        alignSelf: 'center',
    },
    // parallel to h1/h2
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.primary,
        textAlign: 'center',
        marginBottom: 24,
    },
    // parallel to wolt input
    input: {
        backgroundColor: colors.inputBg,
        borderColor: colors.inputBorder,
        borderWidth: 1,
        borderRadius: 50, // Pill-shape
        paddingVertical: 14,
        paddingHorizontal: 20,
        color: '#ffffff',
        fontSize: 16,
        marginBottom: 16,
    },
    inputLabel: {
        color: colors.text,
        marginBottom: 8,
        fontSize: 14,
        fontWeight: '600',
        paddingLeft: 4,
    },
    // parallel to wolt-btn primary
    btnPrimary: {
        backgroundColor: colors.btnPrimaryBg,
        borderRadius: 50,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 8,
    },
    btnPrimaryText: {
        color: colors.btnPrimaryText,
        fontSize: 16,
        fontWeight: 'bold',
    },
    // מקביל ל- .wolt-btn-secondary
    btnSecondary: {
        backgroundColor: colors.btnSecondaryBg,
        borderRadius: 50,
        paddingVertical: 12,
        alignItems: 'center',
    },
    btnSecondaryText: {
        color: colors.textMuted,
        fontWeight: 'bold',
    },
    errorText: {
        color: colors.danger,
        textAlign: 'center',
        fontSize: 14,
        marginBottom: 16,
    }
});