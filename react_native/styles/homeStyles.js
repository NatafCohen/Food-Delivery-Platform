import { StyleSheet, Platform } from 'react-native';

export const homeStyles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: '#fff' 
    },
    safeArea: { 
        flex: 1, 
        backgroundColor: '#fff', 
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
        borderBottomColor: '#f0f0f0', 
        marginBottom: 15, 
    },
    categoryNav: { 
        paddingHorizontal: 16, 
        gap: 16 
    },
    categoryBtn: { 
        alignItems: 'center', 
        width: 75 
    },
    iconCircle: { 
        width: 55, 
        height: 55, 
        borderRadius: 27.5, 
        backgroundColor: '#f5f5f5', 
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
        textAlign: 'center' 
    },
    sectionContainer: { 
        marginBottom: 24 
    },
    sectionTitle: { 
        fontSize: 19, 
        fontWeight: 'bold', 
        marginHorizontal: 16, 
        marginBottom: 12 
    },
    cardWrapper: { 
        width: 300, 
        marginHorizontal: 8 
    },
    alertContainer: { 
        backgroundColor: '#00c2e8', 
        padding: 10, 
        borderRadius: 25, 
        alignItems: 'center',
        marginHorizontal: 20,
        marginTop: 15,
        marginBottom: 5
    },
    alertText: { 
        color: '#fff', 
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
        color: '#8E8E93', 
        textAlign: 'center'
    },
    floatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#00C2E8',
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