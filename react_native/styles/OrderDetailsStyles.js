import { StyleSheet } from 'react-native';

export const OrderDetailsStyles = (colors) => StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: colors.background, 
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
        marginBottom: 20,
        color: colors.text
    },
    card: { 
        backgroundColor: colors.card, 
        padding: 20, 
        borderRadius: 12 
    },
    restaurantName: { 
        fontSize: 20, 
        fontWeight: 'bold',
        color: colors.text 
    },
    status: { 
        color: colors.placeholder, 
        marginBottom: 10 
    },
    divider: { 
        height: 1, 
        backgroundColor: colors.border, 
        marginVertical: 15 
    },
    sectionTitle: { 
        fontWeight: 'bold', 
        marginBottom: 10,
        color: colors.text
    },
    itemRow: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        marginBottom: 5,
        color: colors.text
    },
    total: { 
        fontSize: 18, 
        fontWeight: 'bold', 
        textAlign: 'right', 
        marginTop: 10,
        color: colors.text
    }
});