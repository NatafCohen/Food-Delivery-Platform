import { StyleSheet } from 'react-native';

export const FavoritesScreenStyles = (colors) => StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 20, 
        backgroundColor: colors.background
    },
    center: { 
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
    emptyText: { 
        textAlign: 'center', 
        color: colors.placeholder, 
        marginTop: 50 
    },
    card: { 
        backgroundColor: colors.card, 
        padding: 15, 
        borderRadius: 20, 
        marginBottom: 12, 
        flexDirection: 'row', 
        alignItems: 'center', 
        shadowColor: '#000', 
        shadowOffset: { 
            width: 1, 
            height: 1 
        }, 
        shadowOpacity: 0.1, 
        shadowRadius: 5 
    },
    image: { 
        width: 60, 
        height: 60, 
        borderRadius: 8, 
        marginRight: 15 
    },
    info: { 
        flex: 1 
    },
    name: { 
        fontSize: 16, 
        fontWeight: 'bold',
        color: colors.text 
    },
    address: { 
        fontSize: 12, 
        color: colors.placeholder, 
        marginTop: 4 
    },
    star: { 
        fontSize: 18 
    }
});