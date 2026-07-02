import { StyleSheet } from 'react-native';

export const CartScreenStyles = (colors) => StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: colors.background 
    },
    emptyContainer: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' ,
        backgroundColor: colors.background 

    },
    emptyEmoji: { 
        fontSize: 60, 
        marginBottom: 10 
    },
    emptyText: { 
        fontSize: 18, 
        color: colors.placeholder, 
        fontWeight: 'bold' 
    },
    scrollContent: { 
        padding: 20, 
        paddingBottom: 160 
    },
    sectionTitle: { 
        fontSize: 20, 
        fontWeight: 'bold', 
        color: colors.text, 
        marginBottom: 15 
    },
    itemsContainer: { 
        backgroundColor: colors.card, 
        borderRadius: 15, 
        padding: 15, 
        elevation: 2 
    },
    itemRow: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        borderBottomWidth: 1, 
        borderBottomColor: '#eee', 
        paddingVertical: 15 
    },
    itemDetails: { 
        flex: 1, 
        marginRight: 15 
    },
    itemName: { 
        fontSize: 16, 
        fontWeight: 'bold', 
        color: colors.text
    },
    itemPrice: { 
        fontSize: 15, 
        color: colors.placeholder, 
        marginTop: 4 
    },
    noteInput: { 
        backgroundColor: colors.inputBg, 
        borderRadius: 15, 
        padding: 8, 
        marginTop: 8, 
        fontSize: 13,
        color: colors.text
    },
    quantityControls: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: colors.inputBg, 
        borderRadius: 20, 
        height: 40, 
        paddingHorizontal: 5 
    },
    qtyBtn: { 
        width: 30, 
        height: 30, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    qtyText: { 
        fontSize: 20, 
        fontWeight: 'bold',
        color: colors.text
    },
    qtyAmount: { 
        fontSize: 16, 
        fontWeight: 'bold', 
        marginHorizontal: 10,
        color: colors.text
    },
    addressCard: { 
        backgroundColor: colors.card, 
        padding: 15, 
        borderRadius: 30, 
        marginBottom: 10, 
        borderWidth: 1, 
        borderColor: colors.border
    },
    addressCardSelected: { 
        borderColor: colors.primary, 
        backgroundColor: colors.btnSecondaryBg
    },
    addressLabel: { 
        fontWeight: 'bold', 
        fontSize: 15, 
        marginBottom: 4,
        color: colors.text
    },
    addressText: { 
        color: colors.placeholder, 
        fontSize: 13 
    },
    errorText: { 
        color: '#FF3254', 
        fontSize: 14 
    },
    footer: { 
        position: 'absolute', 
        bottom: 0, 
        width: '100%', 
        backgroundColor: colors.card, 
        padding: 20, 
        elevation: 10, 
        borderTopWidth: 1, 
        borderTopColor: colors.border
    },
    totalRow: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        marginBottom: 15 
    },
    totalLabel: { 
        fontSize: 18, 
        fontWeight: 'bold', 
        color: colors.text
    },
    totalAmount: { 
        fontSize: 20, 
        fontWeight: 'bold', 
        color: colors.primary
    },
    checkoutBtn: { 
        backgroundColor: colors.btnPrimaryBg, 
        paddingVertical: 15, 
        borderRadius: 30, 
        alignItems: 'center' 
    },
    checkoutBtnDisabled: { 
        backgroundColor: colors.border
    },
    checkoutBtnText: { 
        color: colors.btnPrimaryText, 
        fontSize: 16, 
        fontWeight: 'bold' 
    }
});