import { StyleSheet } from 'react-native';

export const OrderDetailsStyles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: '#f8f8f8', 
        padding: 20 
    },
    center: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    header: { 
        fontSize: 24, 
        fontWeight: 'bold', 
        marginBottom: 20 
    },
    card: { 
        backgroundColor: '#fff', 
        padding: 20, 
        borderRadius: 12 
    },
    restaurantName: { 
        fontSize: 20, 
        fontWeight: 'bold' 
    },
    status: { 
        color: '#666', 
        marginBottom: 10 
    },
    divider: { 
        height: 1, 
        backgroundColor: '#eee', 
        marginVertical: 15 
    },
    sectionTitle: { 
        fontWeight: 'bold', 
        marginBottom: 10 
    },
    itemRow: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        marginBottom: 5 
    },
    total: { 
        fontSize: 18, 
        fontWeight: 'bold', 
        textAlign: 'right', 
        marginTop: 10 
    }
});