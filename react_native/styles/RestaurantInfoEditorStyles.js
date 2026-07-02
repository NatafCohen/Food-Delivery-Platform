import { StyleSheet } from 'react-native';

export const RestaurantInfoEditorStyles = (colors) => StyleSheet.create({
    card: {
        backgroundColor: colors.card,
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
        marginBottom: 10,
        color: colors.text
    },
    input: {
        borderWidth: 1,
        borderColor: colors.inputBorder,
        padding: 10,
        borderRadius: 20,
        marginBottom: 8,
        color: colors.text,
        backgroundColor: colors.inputBg
    },
    label: {
        fontWeight: '600',
        marginTop: 10,
        marginBottom: 5,
        color: colors.text

    },
    sectionTitle: { 
        fontWeight: 'bold', 
        marginTop: 10, 
        padding: 5, 
        fontSize: 16,
        color: colors.text
    },
    catWrap: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 10
    },
    catBtn: {
        padding: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.border,
        marginRight: 5,
        marginBottom: 5
    },
    catActive: {
        backgroundColor: colors.primary,
        borderColor: colors.primary
    },
    imageBtn: {
        backgroundColor: colors.btnSecondaryBg,
        padding: 10,
        borderRadius: 20,
        marginVertical: 10,
        alignItems: 'center'
    },
    previewWrapper: {
        alignItems: 'center',
        marginTop: 10
    },
    previewImage: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 100,
        height: 100,
        borderRadius: 50
    },
    button: {
        backgroundColor: colors.btnPrimaryBg,
        padding: 12,
        borderRadius: 20,
        alignItems: 'center',
        marginTop: 15
    },
    buttonText: {
        color: colors.btnPrimaryText,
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
        borderColor: colors.inputBorder,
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