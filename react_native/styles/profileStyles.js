import { StyleSheet } from 'react-native';

export const profileStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f8f8',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        color: '#555',
    },
    errorText: {
        color: 'red',
        fontSize: 16,
    },
    profileHeader: {
        alignItems: 'center',
        paddingTop: 70,
        paddingBottom: 20,
        backgroundColor: '#00C2E8',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: '#00C2E8',
        marginBottom: 15,
    },
    displayNameWrapper: {
    backgroundColor: '#E1F7FF', 
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#00C2E8',
    alignSelf: 'center', 
    marginTop: 10,
},
displayName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF', 
    textShadowColor: '#000',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4, 
},
username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF', 
    textShadowColor: '#000',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4, 
},
    menuContainer: {
        marginTop: 20,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#eee',
    },
    menuButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuTitle: {
        fontSize: 16,
        marginLeft: 15,
        color: '#333',
        fontWeight: '500',
    }
});