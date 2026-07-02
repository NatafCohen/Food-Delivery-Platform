import { StyleSheet } from 'react-native';

export const ownerRestaurantCardStyles = (colors) => StyleSheet.create({
    cardContainer: {
        backgroundColor: colors.card,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4
    },
    cardImage: {
        width: '100%',
        height: 160
    },
    cardBody: {
        padding: 16
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
        color: colors.text
    },
    cardText: {
        fontSize: 14,
        color: colors.placeholder,
        marginBottom: 8
    },
    categoriesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 12
    },
    badge: {
        backgroundColor: colors.inputBg,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        marginRight: 6,
        marginBottom: 6
    },
    badgeText: {
        fontSize: 12,
        color: colors.text
    },
    footer: {
        alignItems: 'flex-end',
        marginTop: 5
    },
    deleteBtn: {
        backgroundColor: '#ff4d4d',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8
    },
    deleteBtnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14
    },
});