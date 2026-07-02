import { StyleSheet } from 'react-native';

export const ProductManagerStyles = (colors) => StyleSheet.create({
    container: { 
        padding: 10 
    },
    title: { 
        fontSize: 20, 
        fontWeight: '800', 
        marginBottom: 10,
        color: colors.text
    },
    categoryBlock: { 
        marginBottom: 20 
    },
    categoryTitle: { 
        fontSize: 16, 
        fontWeight: '700', 
        marginBottom: 8,
        color: colors.text
    },
    card: { 
        backgroundColor: colors.card, 
        borderRadius: 14, 
        padding: 10,
        marginBottom: 10, 
        elevation: 2 
    },
    row: { 
        flexDirection: 'row', 
        alignItems: 'center' 
    },
    image: { 
        width: 60, 
        height: 60, 
        borderRadius: 10, 
        marginRight: 10 
    },
    name: { 
        fontWeight: '700',
        color: colors.text
    },
    price: { 
        color: colors.text
    },
    desc: { 
        fontSize: 12, 
        color: colors.placeholder 
    },
    deleteBtn: { 
        backgroundColor: '#ffe5e5', 
        padding: 6, 
        borderRadius: 8 
    },
    deleteText: { 
        color: '#ff3b3b', 
        fontWeight: '700' 
    },
    editBox: { 
        marginTop: 10 
    },
    input: { 
        backgroundColor: colors.inputBg, 
        padding: 10, 
        borderRadius: 10, 
        marginBottom: 8, 
        color: colors.text
    },
    pickerBox: { 
        backgroundColor: colors.inputBg, 
        borderRadius: 10, 
        marginBottom: 8, 
        overflow: 'hidden', 
        justifyContent: 'center', 
        height: 50 
    },
    imageBtn: { 
        backgroundColor: colors.btnSecondaryBg, 
        padding: 10, 
        borderRadius: 10, 
        alignItems: 'center', 
        marginBottom: 8 
    },
    updateBtn: { 
        backgroundColor: colors.btnPrimaryBg, 
        padding: 12, 
        borderRadius: 10, 
        alignItems: 'center' 
    },
    updateText: { 
        color: colors.btnPrimaryText, 
        fontWeight: '700' 
    },
    addBox: { 
        marginTop: 10, 
        backgroundColor: colors.card, 
        padding: 15, 
        borderRadius: 14 
    },
    subtitle: { 
        fontSize: 16, 
        fontWeight: '700', 
        marginBottom: 10,
        color: colors.text
    },
    addBtn: { 
        backgroundColor: '#28a745', 
        padding: 12, 
        borderRadius: 10, 
        alignItems: 'center' 
    },
    addText: { 
        color: '#fff', 
        fontWeight: '700' 
    },
    previewWrapper: { 
        alignItems: 'center', 
        justifyContent: 'center', 
        marginVertical: 10 
    },
    previewImage: { 
        width: 90, 
        height: 90, 
        borderRadius: 45, 
        borderWidth: 2, 
        borderColor: colors.border
    },

    dropdownButton: { 
        flex: 1, 
        justifyContent: 'center', 
        paddingHorizontal: 10 
    },
    modalOverlay: { 
        flex: 1, 
        justifyContent: 'flex-end', 
        backgroundColor: 'rgba(0,0,0,0.5)' 
    },
    modalContent: { 
        backgroundColor: colors.card, 
        borderTopLeftRadius: 20, 
        borderTopRightRadius: 20, 
        maxHeight: 300, 
        paddingBottom: 20 
    },
    modalOption: { 
        paddingVertical: 15, 
        borderBottomWidth: 1, 
        borderBottomColor: colors.border, 
        alignItems: 'center' 
    },
    modalOptionText: { 
        fontSize: 18, 
        color: colors.text
    }
});