import { StyleSheet } from 'react-native';

export const AddressesStyles = (colors) => StyleSheet.create({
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
        color: '#333' 
    },
    addressCard: { 
        backgroundColor: colors.card, 
        padding: 18, 
        borderRadius: 20, 
        marginVertical: 12, 
        borderWidth: 1, 
        borderColor: colors.border
    },
    activeCard: { 
        borderColor: colors.primary, 
        backgroundColor: colors.btnSecondaryBg
    },
    addressInfo: { 
        marginBottom: 12 
    },
    label: { 
        fontSize: 16, 
        fontWeight: 'bold', 
        color: colors.text
    },
    homeBadge: { 
        backgroundColor: '#FFC107', 
        color: '#fff', 
        fontSize: 10, 
        fontWeight: 'bold', 
        paddingHorizontal: 6, 
        paddingVertical: 2, 
        borderRadius: 10, 
        marginLeft: 8 
    },
    addressText: { 
        fontSize: 14, 
        color: colors.placeholder, 
        marginTop: 4 
    },
    actionsRow: { 
        flexDirection: 'row', 
        justifyContent: 'flex-start', 
        alignItems: 'center', 
        borderTopWidth: 1, 
        borderTopColor: colors.border, 
        paddingTop: 12,
        gap: 10
    },
    activeText: { 
        color: colors.primary, 
        fontWeight: 'bold', 
        fontSize: 14 
    },
    actionBtn: { 
        paddingVertical: 6, 
        paddingHorizontal: 12, 
        backgroundColor: colors.btnSecondaryBg, 
        borderRadius: 20 
    },
    actionBtnText: { 
        color: colors.btnSecondaryText, 
        fontWeight: '600', 
        fontSize: 13 
    },
    emptyText: { 
        textAlign: 'center', 
        color: colors.placeholder, 
        marginTop: 20 
    },
    addButton: { 
        backgroundColor: colors.btnPrimaryBg, 
        padding: 15, 
        borderRadius: 20, 
        alignItems: 'center', 
        marginTop: 10 
    },
    addButtonText: { 
        color: colors.btnPrimaryText, 
        fontWeight: 'bold' 
    },
    modalOverlay: { 
        flex: 1, 
        backgroundColor: 'rgba(0,0,0,0.5)', 
        justifyContent: 'center', 
        padding: 20 
    },
    modalContent: { 
        backgroundColor: colors.card, 
        padding: 20, 
        borderRadius: 15 
    },
    modalTitle: { 
        fontSize: 18, 
        fontWeight: 'bold', 
        marginBottom: 15,
        color: colors.text
    },
    input: { 
        borderWidth: 1, 
        borderColor: colors.inputBorder, 
        borderRadius: 8, 
        padding: 12, 
        marginBottom: 15,
        color: colors.text
    },
    modalBtn: { 
        flex: 1, 
        padding: 12, 
        borderRadius: 8, 
        alignItems: 'center',
        backgroundColor: colors.btnPrimaryBg
    },
    modalBtnText: { 
        color: '#fff', 
        fontWeight: 'bold' 
    }
});