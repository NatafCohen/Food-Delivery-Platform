import { StyleSheet } from 'react-native';

export const menuModalsStyles = StyleSheet.create({
    modalOverlay: { 
        flex: 1, 
        backgroundColor: 'rgba(0,0,0,0.5)', 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    modalContent: { 
        width: '80%', 
        backgroundColor: '#fff', 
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
        color: '#333',
        marginBottom: 8 
    },
    modalSubtitle: { 
        fontSize: 16, 
        color: '#777', 
        textAlign: 'center',
        marginBottom: 20 
    },
    modalDesc: { 
        marginBottom: 20 
    },
    btn: { 
        backgroundColor: '#00c2e8', 
        padding: 15, 
        borderRadius: 30, 
        alignItems: 'center' 
    },
    btnText: { 
        color: '#fff', 
        fontWeight: 'bold' 
    },
    backBtn: { 
        backgroundColor: '#e6f7fc', 
        marginTop: 10,
        padding: 15, 
        borderRadius: 30, 
        alignItems: 'center' 
    },
    backBtnText: { 
        color: '#008ba3', 
        fontWeight: 'bold' 
    },
    closeBtnText: { 
        color: '#008ba3', 
        fontWeight: 'bold' 
    },
    closeBtn: { 
        backgroundColor: '#e6f7fc', 
        fontWeight: 'bold',
        marginTop: 10,
        padding: 15, 
        borderRadius: 30, 
        alignItems: 'center' 
    },
    input: { 
        borderWidth: 1, 
        borderColor: '#ccc', 
        borderRadius: 20, 
        padding: 20, 
        marginTop: 10, 
        marginBottom: 10 
    }
});