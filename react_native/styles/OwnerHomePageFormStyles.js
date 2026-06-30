import { StyleSheet } from 'react-native';

export const OwnerHomePageForm = StyleSheet.create({
  container: { 
    padding: 16 
  },
  label: { 
    fontWeight: 'bold', 
    marginTop: 10, 
    padding:5 
  },
  imageTitle: { 
    fontWeight: 'bold', 
    paddingVertical: 15,  
    fontSize: 16 
  },
  sectionTitle: { 
    fontWeight: 'bold', 
    marginTop: 10, 
    padding:5 , 
    fontSize: 16
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 15, 
    borderRadius: 30, 
    marginTop: 5, 
    color: 'black' 
  },
  errorText: { 
    color: 'red', 
    marginTop: 5 
  },
  timeRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 10, 
    gap: 10 
  },
  
  pickerBoxSmall: { 
    flex: 1, 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 30, 
    height: 50, 
    justifyContent: 'center' 
  },
  pickerBoxFull: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 30, 
    height: 50, 
    justifyContent: 'center', 
    marginTop: 10 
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
    marginBottom: 40, 
    borderRadius: 20, 
    alignItems: 'center' 
  },
  productItem: { 
    marginTop: 4 
  }
});