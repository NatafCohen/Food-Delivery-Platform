import { StyleSheet } from 'react-native';

export const securityStyles = StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 20, 
        backgroundColor: '#f8f8f8' 
    },
    title: { 
        fontSize: 22, 
        fontWeight: 'bold', 
        marginBottom: 20, 
        color: '#333' 
    },
    menuItem: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        backgroundColor: '#fff', 
        padding: 20, 
        borderRadius: 12, 
        shadowColor: '#000', 
        shadowOffset: { 
            width: 0, 
            height: 1 
        }, 
        shadowOpacity: 0.1, 
        shadowRadius: 2 
    },
    menuText: { 
        fontSize: 16, 
        marginLeft: 15, 
        color: '#333', 
        fontWeight: '500' 
    },
    backBtn: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 20 
    },
    backBtnText: { 
        color: '#00C2E8', 
        fontSize: 16, 
        marginLeft: 5 
    },
    button: { 
        backgroundColor: '#00C2E8', 
        padding: 15, 
        borderRadius: 8, 
        alignItems: 'center', 
        marginTop: 10 
    },
    buttonText: { 
        color: '#fff', 
        fontWeight: 'bold' 
    }
});