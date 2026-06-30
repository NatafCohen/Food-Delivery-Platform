import { StyleSheet } from 'react-native';

export const CartScreenStyles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: '#f8f9fa' 
    },
    emptyContainer: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    emptyEmoji: { 
        fontSize: 60, 
        marginBottom: 10 
    },
    emptyText: { 
        fontSize: 18, 
        color: '#666', 
        fontWeight: 'bold' 
    },
    scrollContent: { 
        padding: 20, 
        paddingBottom: 160 
    },
    sectionTitle: { 
        fontSize: 20, 
        fontWeight: 'bold', 
        color: '#333', 
        marginBottom: 15 
    },
    itemsContainer: { 
        backgroundColor: '#fff', 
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
        color: '#333' 
    },
    itemPrice: { 
        fontSize: 15, 
        color: '#555', 
        marginTop: 4 
    },
    noteInput: { 
        backgroundColor: '#f5f5f5', 
        borderRadius: 8, 
        padding: 8, 
        marginTop: 8, 
        fontSize: 13 
    },
    quantityControls: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: '#f0f0f0', 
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
        fontWeight: 'bold' 
    },
    qtyAmount: { 
        fontSize: 16, 
        fontWeight: 'bold', 
        marginHorizontal: 10 
    },
    addressCard: { 
        backgroundColor: '#fff', 
        padding: 15, 
        borderRadius: 12, 
        marginBottom: 10, 
        borderWidth: 1, 
        borderColor: '#ddd' 
    },
    addressCardSelected: { 
        borderColor: '#00c2e8', 
        backgroundColor: '#eaf4f7' 
    },
    addressLabel: { 
        fontWeight: 'bold', 
        fontSize: 15, 
        marginBottom: 4 
    },
    addressText: { 
        color: '#666', 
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
        backgroundColor: '#fff', 
        padding: 20, 
        elevation: 10, 
        borderTopWidth: 1, 
        borderTopColor: '#eee' 
    },
    totalRow: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        marginBottom: 15 
    },
    totalLabel: { 
        fontSize: 18, 
        fontWeight: 'bold', 
        color: '#333' 
    },
    totalAmount: { 
        fontSize: 20, 
        fontWeight: 'bold', 
        color: '#00c2e8' 
    },
    checkoutBtn: { 
        backgroundColor: '#00c2e8', 
        paddingVertical: 15, 
        borderRadius: 30, 
        alignItems: 'center' 
    },
    checkoutBtnDisabled: { 
        backgroundColor: '#a0dbe8' 
    },
    checkoutBtnText: { 
        color: '#fff', 
        fontSize: 16, 
        fontWeight: 'bold' 
    }
});