import { StyleSheet } from 'react-native';

export const RestaurantInfoEditorStyles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 15
    },
    timeRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
        alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 10
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 10,
        borderRadius: 8,
        marginBottom: 8,
        color: 'black'
    },
    label: {
        fontWeight: '600',
        marginTop: 10,
        marginBottom: 5
    },
    sectionTitle: { 
        fontWeight: 'bold', 
        marginTop: 10, 
        padding: 5, 
        fontSize: 16 
    },
    catWrap: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 10
    },
    catBtn: {
        padding: 8,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        marginRight: 5,
        marginBottom: 5
    },
    catActive: {
        backgroundColor: '#00c2e8',
        borderColor: '#00c2e8'
    },
    imageBtn: {
        backgroundColor: '#eee',
        padding: 10,
        borderRadius: 10,
        marginTop: 10,
        alignItems: 'center'
    },
    previewWrapper: {
        alignItems: 'center',
        marginTop: 10
    },
    previewImage: {
        width: 100,
        height: 100,
        borderRadius: 50
    },
    button: {
        backgroundColor: '#00c2e8',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 15
    },
    buttonText: {
        color: '#fff',
        fontWeight: '700'
    },
    error: {
        color: 'red',
        fontSize: 12,
        marginBottom: 5
    },
    
    // Custom Dropdown Styles
    smallPicker: {
        width: 90,
        height: 50,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 20,
        justifyContent: 'center',
        overflow: 'hidden',
    },
    dropdownButton: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        paddingHorizontal: 15 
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