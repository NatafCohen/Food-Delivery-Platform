import { StyleSheet } from 'react-native';

export const personalInfoStyles = StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 20, 
        backgroundColor: '#fff' 
    },
    title: { 
        fontSize: 22, 
        fontWeight: 'bold', 
        marginBottom: 20 
    },
    avatar: { 
        width: 100, 
        height: 100, 
        borderRadius: 50, 
        borderWidth: 3, 
        borderColor: '#00C2E8' 
    },
    uploadBtn: { 
        marginTop: 10, 
        padding: 8, 
        backgroundColor: '#e6f7fc', 
        borderRadius: 20 
    },
    uploadBtnText: { 
        color: '#008ba3', 
        fontWeight: 'bold', 
        fontSize: 12 
    },
    label: { 
        color: '#666', 
        marginBottom: 5 
    },
    input: { 
        borderWidth: 1, 
        borderColor: '#ccc', 
        borderRadius: 8, 
        padding: 10, 
        marginBottom: 15 
    },
    actionBtn: { 
        backgroundColor: '#00C2E8', 
        padding: 15, borderRadius: 8, 
        alignItems: 'center' 
    },
    btnText: { 
        color: '#fff', 
        fontWeight: 'bold' 
    }
});