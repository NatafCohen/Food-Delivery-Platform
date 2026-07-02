import { StyleSheet } from 'react-native';

export const profileStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        color: colors.placeholder,
    },
    errorText: {
        color: 'red',
        fontSize: 16,
    },
    profileHeader: {
        alignItems: 'center',
        paddingTop: 70,
        paddingBottom: 20,
        backgroundColor: colors.card,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: colors.primary,
        marginBottom: 15,
    },
    displayNameWrapper: {
    backgroundColor: colors.btnSecondaryBg, 
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    alignSelf: 'center', 
    marginTop: 10,
    },
    displayName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.text, 
        textShadowColor: '#000',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 4, 
    },
    username: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.text, 
        textShadowColor: '#000',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 4, 
    },
    menuContainer: {
        marginTop: 20,
        backgroundColor: colors.card,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: colors.border,
    },
    menuButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuTitle: {
        fontSize: 16,
        marginLeft: 15,
        color: colors.text,
        fontWeight: '500',
    }
});