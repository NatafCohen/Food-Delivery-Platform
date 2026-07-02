import { StyleSheet } from 'react-native';

export const menuModalsStyles = (colors) => StyleSheet.create({
    modalOverlay: { 
        flex: 1, 
        backgroundColor: 'rgba(0,0,0,0.5)', 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    modalContent: { 
        width: '80%', 
        backgroundColor: colors.background, 
        padding: 20, 
        borderRadius: 20 
    },
    modalImage: { 
        width: '100%', 
        height: 150, 
        borderRadius: 10 
    },
    modalTitle: { 
        fontSize: 22, 
        fontWeight: 'bold', 
        textAlign: 'center',
        color: colors.text,
        marginBottom: 8 
    },
    modalSubtitle: { 
        fontSize: 16, 
        textAlign: 'center',
        marginBottom: 20,
        color: colors.text
    },
    modalDesc: { 
        marginBottom: 20,
        color: colors.text
    },
    btn: { 
        backgroundColor: colors.btnPrimaryBg, 
        padding: 15, 
        borderRadius: 30, 
        alignItems: 'center' 
    },
    btnText: { 
        color: colors.btnPrimaryText, 
        fontWeight: 'bold' 
    },
    backBtn: { 
        backgroundColor: colors.btnSecondaryBg, 
        marginTop: 10,
        padding: 15, 
        borderRadius: 30, 
        alignItems: 'center' 
    },
    backBtnText: { 
        color: colors.btnSecondaryText, 
        fontWeight: 'bold' 
    },
    closeBtnText: { 
        color: colors.btnSecondaryText, 
        fontWeight: 'bold' 
    },
    closeBtn: { 
        backgroundColor: colors.btnSecondaryBg, 
        fontWeight: 'bold',
        marginTop: 10,
        padding: 15, 
        borderRadius: 30, 
        alignItems: 'center' 
    },
    input: { 
        borderWidth: 1, 
        borderColor: colors.inputBorder, 
        borderRadius: 20, 
        padding: 20, 
        marginTop: 10, 
        marginBottom: 10,
        color: colors.text,
        backgroundColor: colors.inputBg
    }
});