import { StyleSheet } from 'react-native';

export const OwnerHomePageFormStyles = StyleSheet.create({
    container: { 
      padding: 16 
    },
    label: { 
      fontWeight: 'bold', 
      marginTop: 10, 
      padding: 5 
    },
    imageTitle: { 
      fontWeight: 'bold', 
      paddingVertical: 15, 
      fontSize: 16 
    },
    sectionTitle: { 
      fontWeight: 'bold', 
      marginTop: 10, 
      padding: 5, 
      fontSize: 16 
    },
    input: { 
      borderWidth: 1, 
      borderColor: '#ccc', 
      padding: 15, 
      borderRadius: 30, 
      marginTop: 5 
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
      gap: 10 
    },
    pickerBoxSmall: { 
      flex: 1, 
      borderWidth: 1, 
      borderColor: '#ccc', 
      borderRadius: 30, 
      height: 60, 
      justifyContent: 'center' 
    },
    pickerBoxFull: { 
      borderWidth: 1, 
      borderColor: '#ccc', 
      borderRadius: 20, 
      marginTop: 10, 
      height: 60, 
      justifyContent: 'center' 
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
      borderColor: '#00C2E8' 
    },
    catSelected: { 
      backgroundColor: '#00C2E8', 
      borderColor: '#00C2E8' 
    },
    addBtn: { 
      backgroundColor: '#a5a3a3', 
      padding: 12, 
      marginTop: 10, 
      borderRadius: 20, 
      alignItems: 'center' 
    },
    saveBtn: { 
      backgroundColor: '#00C2E8', 
      padding: 14, 
      marginTop: 20, 
      borderRadius: 20, 
      alignItems: 'center', 
      marginBottom: 40 
    },
    productItem: { 
      marginTop: 4 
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
      backgroundColor: 'white', 
      borderRadius: 10, 
      padding: 10 
    },
    modalOption: { 
      padding: 15, 
      borderBottomWidth: 1, 
      borderBottomColor: '#eee', 
      alignItems: 'center' 
    },
    modalOptionText: { 
      fontSize: 16, 
      color: 'black' 
    },
});