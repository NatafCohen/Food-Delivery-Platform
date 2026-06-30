import { StyleSheet } from 'react-native';

export const FavoritesScreenStyles = StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 20, 
        backgroundColor: '#f8f8f8' 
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
        color: '#333' 
    },
    emptyText: { 
        textAlign: 'center', 
        color: '#777', 
        marginTop: 50 
    },
    card: { 
        backgroundColor: '#fff', 
        padding: 15, 
        borderRadius: 12, 
        marginBottom: 12, 
        flexDirection: 'row', 
        alignItems: 'center', 
        shadowColor: '#000', 
        shadowOffset: { 
            width: 0, 
            height: 1 
        }, 
        shadowOpacity: 0.1, 
        shadowRadius: 2 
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
        fontWeight: 'bold' 
    },
    address: { 
        fontSize: 12, 
        color: '#666', 
        marginTop: 4 
    },
    star: { 
        fontSize: 18 
    }
});