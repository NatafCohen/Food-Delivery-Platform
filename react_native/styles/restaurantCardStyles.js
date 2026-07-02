import { StyleSheet } from 'react-native';

export const restaurantCardStyles = (colors) => StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        borderRadius: 15,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 5,
        elevation: 5,
        borderWidth: 0.7,
        borderColor: colors.border,
    },
    body: { 
        padding: 16 
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    name: { 
        flex: 1, 
        fontSize: 18, 
        fontWeight: 'bold', 
        color: colors.text 
    },
    favoriteButton: { 
        padding: 4 
    },
    address: { 
        fontSize: 12, 
        marginBottom: 12, 
        color: colors.placeholder, 
        opacity: 0.8 
    },
    badgeRow: { 
        flexDirection: 'row', 
        flexWrap: 'wrap', 
        gap: 8, 
        marginBottom: 8 
    },
    categoryBadge: {
        backgroundColor: colors.inputBg,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        elevation: 2,
    },
    categoryBadgeText: { 
        fontSize: 12 
    },
    buttonContainer: { 
        alignItems: 'flex-end', 
        marginTop: 8 
    },
    deleteButton: {
        backgroundColor: colors.btnSecondaryBg,
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.border,
    },
    deleteButtonText: { 
        color: colors.btnSecondaryText, 
        fontSize: 13, 
        fontWeight: '600' 
    }
});