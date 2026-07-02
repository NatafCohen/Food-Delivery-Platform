import { StyleSheet } from 'react-native';

export const homeHeaderStyles = (colors) => StyleSheet.create({
  headerContainer: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingBottom: 0,
    paddingTop: 0,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  addressTouchArea: {
    flex: 1,
  },
  deliveryText: {
    color: colors.text,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  addressText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.border,
  },
  loginBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  loginBtnText: {
    color: colors.text,
    fontWeight: 'bold',
    fontSize: 14,
  },
  searchContainer: {
    backgroundColor: colors.inputBg,
    borderRadius: 50,
    paddingHorizontal: 16,
    height: 45,
    justifyContent: 'center',
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
  },
  dragHandle: {
    width: 40,
    height: 5,
    backgroundColor: colors.inputBorder,
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 15,
  },
  sheetTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#8E8E93',
    textTransform: colors.placeholder,
    marginBottom: 15,
  },
  addressItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border
  },
  activeAddressItem: {
    backgroundColor: colors.btnSecondaryBg,
    borderRadius: 10,
    paddingHorizontal: 10,
    borderBottomWidth: 0,
  },
  addressItemIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  addressItemText: {
    flex: 1,
  },
  addressItemLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  addressItemDetail: {
    fontSize: 14,
    color: colors.placeholder,
    marginTop: 2,
  },
  checkIcon: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: 'bold',
  }
});