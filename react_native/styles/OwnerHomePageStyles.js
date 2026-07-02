import { StyleSheet } from 'react-native';

export const OwnerHomePageStyles = (colors) => StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 20, 
        backgroundColor: colors.background
    },
    center: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
        alignItems: 'center'
    },
    h2: { 
        fontSize: 24, 
        fontWeight: 'bold',
        color: colors.text
    },
    h4: { 
        fontSize: 18, 
        fontWeight: 'bold', 
        marginTop: 20, 
        marginBottom: 10,
        color: colors.text
    },
    muted: { 
        color: colors.placeholder
    },
    primaryBtn: {
        backgroundColor: colors.btnPrimaryBg,
        padding: 12,
        borderRadius: 20
    },
    btnText: { 
        color: colors.btnPrimaryText, 
        fontWeight: 'bold' ,
    },
    logoutButton: {
        padding: 12,
        backgroundColor: '#fd7373',
        borderRadius: 20,
        elevation: 2
    },
    logoutbtnText: { 
        color: colors.btnPrimaryText, 
        fontWeight: 'bold' ,
    },

    error: { 
        color: 'red', 
        textAlign: 'center', 
        marginBottom: 10 
    }
});