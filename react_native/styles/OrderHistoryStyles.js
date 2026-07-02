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
        borderRadius: 20, 
        marginBottom: 15,
        marginHorizontal: 5,
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 2,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 5,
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