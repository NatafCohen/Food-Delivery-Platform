import { StyleSheet } from 'react-native';

export const ProductManagerStyles = StyleSheet.create({
    container: { 
        padding: 10 
    },
    title: { 
        fontSize: 20, 
        fontWeight: '800', 
        marginBottom: 10 
    },
    categoryBlock: { 
        marginBottom: 20 
    },
    categoryTitle: { 
        fontSize: 16, 
        fontWeight: '700', 
        marginBottom: 8 
    },
    card: { 
        backgroundColor: '#fff', 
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
        fontWeight: '700' 
    },
    price: { 
        color: '#444' 
    },
    desc: { 
        fontSize: 12, 
        color: '#777' 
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
        backgroundColor: '#f4f4f4', 
        padding: 10, 
        borderRadius: 10, 
        marginBottom: 8, 
        color: 'black' 
    },
    pickerBox: { 
        backgroundColor: '#f4f4f4', 
        borderRadius: 10, 
        marginBottom: 8, 
        overflow: 'hidden', 
        justifyContent: 'center', 
        height: 50 
    },
    imageBtn: { 
        backgroundColor: '#eee', 
        padding: 10, 
        borderRadius: 10, 
        alignItems: 'center', 
        marginBottom: 8 
    },
    updateBtn: { 
        backgroundColor: '#00c2e8', 
        padding: 12, 
        borderRadius: 10, 
        alignItems: 'center' 
    },
    updateText: { 
        color: '#fff', 
        fontWeight: '700' 
    },
    addBox: { 
        marginTop: 10, 
        backgroundColor: '#fff', 
        padding: 15, 
        borderRadius: 14 
    },
    subtitle: { 
        fontSize: 16, 
        fontWeight: '700', 
        marginBottom: 10 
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
        borderColor: '#ddd' 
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
        backgroundColor: 'white', 
        borderTopLeftRadius: 20, 
        borderTopRightRadius: 20, 
        maxHeight: 300, 
        paddingBottom: 20 
    },
    modalOption: { 
        paddingVertical: 15, 
        borderBottomWidth: 1, 
        borderBottomColor: '#eee', 
        alignItems: 'center' 
    },
    modalOptionText: { 
        fontSize: 18, 
        color: 'black' 
    }
});