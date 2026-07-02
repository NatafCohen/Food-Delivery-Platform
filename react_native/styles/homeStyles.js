import { StyleSheet, Platform } from 'react-native';

export const homeStyles = (colors) => StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: colors.background
    },
    safeArea: { 
        flex: 1, 
        backgroundColor: colors.background, 
        marginTop: Platform.OS === 'ios' ? -50 : 0 
    },
    center: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    categoryNavWrapper: { 
        paddingVertical: 12, 
        borderBottomWidth: 1,  
        borderBottomColor: colors.border, 
        marginBottom: 15, 
    },
    categoryNav: { 
        paddingHorizontal: 16, 
        gap: 16 
    },
    categoryBtn: { 
        alignItems: 'center', 
        width: 75 ,
    },
    iconCircle: { 
        width: 55, 
        height: 55, 
        borderRadius: 27.5, 
        backgroundColor: colors.inputBg, 
        alignItems: 'center', 
        justifyContent: 'center' 
    },
    iconText: { 
        fontSize: 22 
    },
    categoryLabel: { 
        fontSize: 11, 
        fontWeight: 'bold', 
        marginTop: 6, 
        textAlign: 'center',
        color: colors.text
    },
    sectionContainer: { 
        marginBottom: 24 
    },
    sectionTitle: { 
        fontSize: 19, 
        fontWeight: 'bold', 
        marginHorizontal: 16, 
        marginBottom: 12,
        color: colors.text
    },
    cardWrapper: { 
        width: 300, 
        marginHorizontal: 8 
    },
    alertContainer: { 
        backgroundColor: colors.btnPrimaryBg, 
        padding: 10, 
        borderRadius: 25, 
        alignItems: 'center',
        marginHorizontal: 20,
        marginTop: 15,
        marginBottom: 5
    },
    alertText: { 
        color: colors.btnPrimaryText, 
        fontWeight: 'bold',
        fontSize: 14
    },
    emptyContainer: { 
        marginTop: 50, 
        alignItems: 'center', 
        padding: 20
    },
    emptyText: { 
        fontSize: 16, 
        color: colors.placeholder, 
        textAlign: 'center'
    },
    floatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: colors.btnPrimaryBg,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    zIndex: 1000
},
});