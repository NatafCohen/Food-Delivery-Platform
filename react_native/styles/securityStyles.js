import { StyleSheet } from 'react-native';

export const securityStyles = (colors) => StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 20, 
        backgroundColor: colors.background 
    },
    title: { 
        fontSize: 22, 
        fontWeight: 'bold', 
        marginBottom: 20, 
        color: colors.text
    },
    menuItem: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        backgroundColor: colors.card, 
        padding: 20, 
        borderRadius: 12, 
        shadowColor: '#000', 
        shadowOffset: { 
            width: 0, 
            height: 1 
        }, 
        shadowOpacity: 0.1, 
        shadowRadius: 2 
    },
    menuText: { 
        fontSize: 16, 
        marginLeft: 15, 
        color: colors.text, 
        fontWeight: '500' 
    },
    backBtn: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 20 
    },
    backBtnText: { 
        color: colors.primary, 
        fontSize: 16, 
        marginLeft: 5 
    },
    button: { 
        backgroundColor: colors.btnPrimaryBg, 
        padding: 15, 
        borderRadius: 8, 
        alignItems: 'center', 
        marginTop: 10 
    },
    buttonText: { 
        color: colors.btnPrimaryText, 
        fontWeight: 'bold' 
    }
});