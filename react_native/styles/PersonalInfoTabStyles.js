import { StyleSheet } from 'react-native';

export const PersonalInfoTabStyles = (colors) => StyleSheet.create({
    container: { 
        padding: 20 
    },
    label: { 
        fontSize: 16, 
        fontWeight: 'bold', 
        marginBottom: 5, 
        color: colors.text
    },
    input: { 
        backgroundColor: colors.inputBg, 
        padding: 12, 
        borderRadius: 8, 
        marginBottom: 15,
        color: colors.text,
        borderColor: colors.inputBorder,
        borderWidth: 1
    },
    disabledInput: { 
        color: colors.placeholder
    },
    buttonContainer: { 
        flexDirection: 'row', 
        gap: 10 
    },
    btn: { 
        flex: 1, 
        padding: 15, 
        borderRadius: 8, 
        alignItems: 'center' 
    },
    saveBtn: { 
        backgroundColor: colors.btnPrimaryBg
    },
    cancelBtn: { 
        backgroundColor: colors.border
    },
    btnText: { 
        color: colors.btnPrimaryText, 
        fontWeight: 'bold' 
    },
    editBtn: { 
        padding: 15, 
        backgroundColor: colors.btnSecondaryBg, 
        borderRadius: 8, 
        alignItems: 'center' 
    },
    editBtnText: { 
        color: colors.btnSecondaryText, 
        fontWeight: 'bold' 
    }
});