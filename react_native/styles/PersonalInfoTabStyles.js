import { StyleSheet } from 'react-native';

export const PersonalInfoTabStyles = StyleSheet.create({
    container: { 
        padding: 20 
    },
    label: { 
        fontSize: 16, 
        fontWeight: 'bold', 
        marginBottom: 5, 
        color: '#333' 
    },
    input: { 
        backgroundColor: '#f0f0f0', 
        padding: 12, 
        borderRadius: 8, 
        marginBottom: 15 
    },
    disabledInput: { 
        color: '#888' 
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
        backgroundColor: '#00C2E8' 
    },
    cancelBtn: { 
        backgroundColor: '#ccc' 
    },
    btnText: { 
        color: '#fff', 
        fontWeight: 'bold' 
    },
    editBtn: { 
        padding: 15, 
        backgroundColor: '#f0f0f0', 
        borderRadius: 8, 
        alignItems: 'center' 
    },
    editBtnText: { 
        color: '#00C2E8', 
        fontWeight: 'bold' 
    }
});