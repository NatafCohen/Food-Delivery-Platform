import { StyleSheet } from 'react-native';

export const OwnerHomePageStyles = StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 20, 
        backgroundColor: '#fff' 
    },
    center: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
        alignItems: 'center'
    },
    h2: { 
        fontSize: 24, 
        fontWeight: 'bold' 
    },
    h4: { 
        fontSize: 18, 
        fontWeight: 'bold', 
        marginTop: 20, 
        marginBottom: 10 
    },
    muted: { 
        color: '#666' 
    },
    primaryBtn: {
        backgroundColor: '#00c2e8',
        padding: 12,
        borderRadius: 8
    },
    btnText: { 
        color: '#fff', 
        fontWeight: 'bold' 
    },
    logoutButton: {
        padding: 8,
        backgroundColor: '#fff',
        borderRadius: 20,
        elevation: 2
    },
    error: { 
        color: 'red', 
        textAlign: 'center', 
        marginBottom: 10 
    }
});