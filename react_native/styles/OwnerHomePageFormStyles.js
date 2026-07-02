import { StyleSheet } from 'react-native';

export const OwnerHomePageFormStyles = (colors) => StyleSheet.create({
    container: { 
      padding: 16 
    },
    label: { 
      fontWeight: 'bold', 
      marginTop: 10, 
      padding: 5,
      color: colors.text
    },
    imageTitle: { 
      fontWeight: 'bold', 
      paddingVertical: 15, 
      fontSize: 16,
      color: colors.text
    },
    sectionTitle: { 
      fontWeight: 'bold', 
      marginTop: 10, 
      padding: 5, 
      fontSize: 16,
      color: colors.text
    },
    input: { 
      borderWidth: 1, 
      borderColor: colors.inputBorder, 
      padding: 15, 
      borderRadius: 30, 
      marginTop: 5,
      color: colors.text,
      backgroundColor: colors.inputBg
    },
    validationError: { 
      color: 'red', 
      fontSize: 12, 
      marginLeft: 10, 
      marginTop: 2 
    },
    errorText: { 
      color: 'red', 
      marginTop: 5, 
      textAlign: 'center', 
      fontWeight: 'bold' 
    },
    timeRow: { 
      flexDirection: 'row', 
      alignItems: 'center', 
      marginTop: 20, 
      gap: 10,
      color: colors.text
    },
    pickerBoxSmall: { 
      flex: 1, 
      borderWidth: 1, 
      borderColor: colors.inputBorder, 
      borderRadius: 30, 
      height: 60, 
      justifyContent: 'center',
      backgroundColor: colors.inputBg
    },
    pickerBoxFull: { 
      borderWidth: 1, 
      borderColor: colors.inputBorder, 
      borderRadius: 20, 
      marginTop: 10, 
      height: 60, 
      justifyContent: 'center',
      backgroundColor: colors.inputBg
    },
    categoriesWrap: { 
      flexDirection: 'row', 
      flexWrap: 'wrap', 
      marginTop: 10 
    },
    catBtn: { 
      padding: 8, 
      margin: 4, 
      borderWidth: 1, 
      borderRadius: 20, 
      borderColor: colors.primary
    },
    catSelected: { 
      backgroundColor: colors.primary, 
      borderColor: colors.primary
    },
    addBtn: { 
      backgroundColor: colors.btnSecondaryBg, 
      padding: 12, 
      marginTop: 10, 
      borderRadius: 20, 
      alignItems: 'center' 
    },
    saveBtn: { 
      backgroundColor: colors.btnPrimaryBg, 
      padding: 14, 
      marginTop: 20, 
      borderRadius: 20, 
      alignItems: 'center', 
      marginBottom: 40 
    },
    productItem: { 
      marginTop: 4,
      color: colors.text
    },
    
    dropdownButton: { 
      paddingHorizontal: 15, 
      width: '100%' 
    },
    modalOverlay: { 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center', 
      backgroundColor: 'rgba(0,0,0,0.5)' 
    },
    modalContent: { 
      width: '80%', 
      maxHeight: '50%', 
      backgroundColor: colors.card, 
      borderRadius: 10, 
      padding: 10 
    },
    modalOption: { 
      padding: 15, 
      borderBottomWidth: 1, 
      borderBottomColor: colors.border, 
      alignItems: 'center' 
    },
    modalOptionText: { 
      fontSize: 16, 
      color: colors.text
    },
});