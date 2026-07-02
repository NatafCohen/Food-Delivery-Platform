import { StyleSheet } from 'react-native';

export const personalInfoStyles = (colors) => StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 20, 
        backgroundColor: colors.background
    },
    title: { 
        fontSize: 22, 
        fontWeight: 'bold', 
        marginBottom: 20,
        color: colors.text
    },
    avatar: { 
        width: 100, 
        height: 100, 
        borderRadius: 50, 
        borderWidth: 3, 
        borderColor: colors.primary
    },
    uploadBtn: { 
        marginTop: 10, 
        padding: 8, 
        backgroundColor: colors.btnSecondaryBg, 
        borderRadius: 20 
    },
    uploadBtnText: { 
        color: colors.btnSecondaryText, 
        fontWeight: 'bold', 
        fontSize: 12 
    },
    label: { 
        color: colors.placeholder, 
        marginBottom: 5 
    },
    input: { 
        borderWidth: 1, 
        borderColor: colors.inputBorder, 
        borderRadius: 15, 
        padding: 10, 
        marginBottom: 15,
        color: colors.text
    },
    actionBtn: { 
        backgroundColor: colors.btnPrimaryBg, 
        padding: 15, borderRadius: 15, 
        alignItems: 'center' 
    },
    btnText: { 
        color: colors.btnPrimaryText, 
        fontWeight: 'bold' 
    }
});