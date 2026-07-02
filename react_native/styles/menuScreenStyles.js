import { StyleSheet } from 'react-native';

export const menuScreenStyles = (colors) => StyleSheet.create({
    modalOverlay: { 
        flex: 1, 
        backgroundColor: 'rgba(0,0,0,0.5)', 
        justifyContent: 'flex-end' 
    },
    modalContent: { 
        height: '92%', 
        backgroundColor: colors.background, 
        borderTopLeftRadius: 20, 
        borderTopRightRadius: 20, 
        overflow: 'hidden' 
    },
    loadingContainer: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    closeButton: {
        position: 'absolute', 
        top: 15, 
        right: 15, 
        zIndex: 10, 
        backgroundColor: colors.card, 
        borderRadius: 20, 
        width: 36, 
        height: 36, 
        justifyContent: 'center', 
        alignItems: 'center', 
        elevation: 4 
    },
    closeButtonText: { 
        fontSize: 18, 
        fontWeight: 'bold', 
        color: colors.text
    },
    headerContainer: { 
        backgroundColor: colors.background
    },
    restImageBackground: { 
        width: '100%', 
        height: 220, 
        justifyContent: 'flex-end' 
    },
    headerOverlay: { 
        backgroundColor: 'rgba(0,0,0,0.4)', 
        padding: 20 
    },
    titleRow: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: 5 
    },
    restName: { 
        flex: 1, 
        fontSize: 26, 
        fontWeight: 'bold', 
        color: '#fff' 
    },
    favoriteButton: { 
        padding: 4 
    },
    restDetailsBox: { 
        padding: 20 
    },
    restAddress: { 
        fontSize: 14, 
        color: colors.placeholder, 
        fontWeight: 'bold' 
    },
    dot: { 
        fontSize: 14, 
        color: colors.placeholder, 
        marginHorizontal: 4 
    },
    closingTime: { 
        fontSize: 14, 
        fontWeight: 'bold', 
        color: colors.placeholder
    },
    categoryBarWrapper: { 
        borderBottomWidth: 1, 
        borderBottomColor: colors.border, 
        backgroundColor: colors.background
    },
    categoryBar: { 
        paddingHorizontal: 15, 
        paddingVertical: 10, 
        alignItems: 'center' 
    },
    catBtn: { 
        marginRight: 12, 
        paddingVertical: 8, 
        paddingHorizontal: 16, 
        backgroundColor: colors.btnSecondaryBg, 
        borderRadius: 20 
    },
    catText: { 
        fontSize: 14, 
        fontWeight: 'bold', 
        color: '#4fa8c7' 
    },
    sectionHeader: { 
        fontSize: 20, 
        fontWeight: 'bold', 
        backgroundColor: colors.background, 
        paddingHorizontal: 20, 
        paddingVertical: 12, 
        color: colors.primary
    },
    productCard: { 
        flexDirection: 'row', 
        padding: 15, 
        borderBottomWidth: 1, 
        borderBottomColor: colors.border, 
        alignItems: 'center', 
        justifyContent: 'space-between' 
    },
    productName: { 
        fontSize: 16, 
        fontWeight: 'bold', 
        color: colors.text
    },
    productDescription: { 
        color: colors.placeholder, 
        marginVertical: 6, 
        fontSize: 13, 
        lineHeight: 18 
    },
    productPrice: { 
        fontWeight: 'bold', 
        fontSize: 16, 
        color: '#333', 
        marginTop: 4 
    },
    productImage: { 
        width: 80, 
        height: 80, 
        borderRadius: 10, 
        marginRight: 15 
    },
    productInfo: { 
        flex: 1, 
        alignItems: 'flex-start' 
    },
    addButton: { 
        backgroundColor: colors.btnSecondaryBg, 
        paddingHorizontal: 16, 
        paddingVertical: 6, 
        borderRadius: 20, 
        marginLeft: 10, 
        borderWidth: 1, 
        borderColor: colors.border, 
        elevation: 3 
    },
    addButtonText: { 
        color: '#4fa8c7', 
        fontWeight: 'bold', 
        fontSize: 14 
    },
    categoryTagsRow: { 
        flexDirection: 'row', 
        flexWrap: 'wrap' 
    },
    categoryTag: { 
        backgroundColor: 'rgba(255,255,255,0.2)', 
        paddingHorizontal: 10, 
        paddingVertical: 4, 
        borderRadius: 12, 
        marginRight: 8 
    },
    categoryTagText: { 
        fontSize: 12, 
        color: '#fff', 
        fontWeight: '600' 
    },
    infoRow: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        flexWrap: 'wrap' 
    },
    floatingCartButton: {
        position: 'absolute',
        bottom: 30,
        left: 20,
        right: 20,
        backgroundColor: colors.btnPrimaryBg,
        borderRadius: 30,
        paddingVertical: 15,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
    },
    floatingCartText: {
        color: colors.btnPrimaryText,
        fontSize: 16,
        fontWeight: 'bold',
    },
    floatingCartTotal: {
        color: colors.btnPrimaryText,
        fontSize: 16,
        fontWeight: 'bold',
    },
    cartBadge: {
        backgroundColor: '#008ba3',
        borderRadius: 15,
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cartBadgeText: {
        color: '#fff',
        fontWeight: 'bold',
    }
});