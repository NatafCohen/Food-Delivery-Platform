import { StyleSheet } from 'react-native';

export const OrderHistoryStyles = (colors) => StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: colors.background, 
        padding: 20 
    },
    centerContainer: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    title: { 
        fontSize: 22, 
        fontWeight: 'bold', 
        marginBottom: 20, 
        color: colors.text
    },
    orderCard: { 
        backgroundColor: colors.card, 
        padding: 20, 
        borderRadius: 12, 
        marginBottom: 15,
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        shadowColor: '#000', 
        shadowOffset: { 
            width: 0, 
            height: 1 
        }, 
        shadowOpacity: 0.1, 
        shadowRadius: 2
    },
    restaurantName: { 
        fontSize: 16, 
        fontWeight: 'bold',
        color: colors.text
    },
    status: { 
        color: 'green', 
        fontSize: 12, 
        marginTop: 4 
    },
    price: { 
        fontSize: 16, 
        fontWeight: 'bold',
        color: colors.text
    },
    errorText: { 
        color: 'red' 
    },
    emptyContainer: { 
        alignItems: 'center', 
        marginTop: 50,
        color: colors.text
    },
    emptyText: { 
        textAlign: 'center', 
        color: colors.placeholder, 
        marginTop: 50 
    },
});