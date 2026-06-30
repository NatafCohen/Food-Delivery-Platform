import { StyleSheet } from 'react-native';

export const AddressesStyles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: '#f8f8f8', 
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
        backgroundColor: '#fff', 
        padding: 18, 
        borderRadius: 12, 
        marginBottom: 12, 
        borderWidth: 1, 
        borderColor: '#eee' 
    },
    activeCard: { 
        borderColor: '#00C2E8', 
        backgroundColor: '#F0FAFF' 
    },
    addressInfo: { 
        marginBottom: 12 
    },
    label: { 
        fontSize: 16, 
        fontWeight: 'bold', 
        color: '#333' 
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
        color: '#666', 
        marginTop: 4 
    },
    actionsRow: { 
        flexDirection: 'row', 
        justifyContent: 'flex-start', 
        alignItems: 'center', 
        borderTopWidth: 1, 
        borderTopColor: '#f0f0f0', 
        paddingTop: 12,
        gap: 10
    },
    activeText: { 
        color: '#00C2E8', 
        fontWeight: 'bold', 
        fontSize: 14 
    },
    actionBtn: { 
        paddingVertical: 6, 
        paddingHorizontal: 12, 
        backgroundColor: '#eaf4f7', 
        borderRadius: 20 
    },
    actionBtnText: { 
        color: '#008ba3', 
        fontWeight: '600', 
        fontSize: 13 
    },
    emptyText: { 
        textAlign: 'center', 
        color: '#777', 
        marginTop: 20 
    },
    addButton: { 
        backgroundColor: '#00C2E8', 
        padding: 15, 
        borderRadius: 8, 
        alignItems: 'center', 
        marginTop: 10 
    },
    addButtonText: { 
        color: '#fff', 
        fontWeight: 'bold' 
    },
    modalOverlay: { 
        flex: 1, 
        backgroundColor: 'rgba(0,0,0,0.5)', 
        justifyContent: 'center', 
        padding: 20 
    },
    modalContent: { 
        backgroundColor: '#fff', 
        padding: 20, 
        borderRadius: 15 
    },
    modalTitle: { 
        fontSize: 18, 
        fontWeight: 'bold', 
        marginBottom: 15 
    },
    input: { 
        borderWidth: 1, 
        borderColor: '#ddd', 
        borderRadius: 8, 
        padding: 12, 
        marginBottom: 15 
    },
    modalBtn: { 
        flex: 1, 
        padding: 12, 
        borderRadius: 8, 
        alignItems: 'center' 
    },
    modalBtnText: { 
        color: '#fff', 
        fontWeight: 'bold' 
    }
});