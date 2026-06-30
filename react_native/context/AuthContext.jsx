import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../apiConfig';
import { AuthenticatedFetch } from './AuthenticatedFetch'; 

const AuthContext = createContext(null);

const fetchUserDetails = async (role, userId, currentToken) => {
    const detailsEndpoint = role === 'owner' ? `/api/owners/${userId}` : `/api/users/${userId}`;
    const response = await AuthenticatedFetch(detailsEndpoint, currentToken);
    if (!response.ok) throw new Error("Failed to fetch user details");
    return await response.json();
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadStorageData = async () => {
            try {
                const storedToken = await AsyncStorage.getItem('token');
                if (storedToken) {
                    const username = await AsyncStorage.getItem('username');
                    const role = await AsyncStorage.getItem('role');
                    const userId = await AsyncStorage.getItem('userId');
                    const avatar = await AsyncStorage.getItem('avatar');
                    const addressesStr = await AsyncStorage.getItem('addresses');

                    const detailsEndpoint = role === 'owner' ? `/api/owners/${userId}` : `/api/users/${userId}`;
                    const response = await fetch(`${API_URL}${detailsEndpoint}`, {
                        headers: { Authorization: `Bearer ${storedToken}` }
                    });

                    if (response.status === 401 || response.status === 404) {
                        await AsyncStorage.multiRemove(['token', 'username', 'role', 'userId', 'addresses', 'avatar']);
                        setToken(null);
                        setUser(null);
                        setIsLoading(false);
                        return;
                    }

                    setToken(storedToken);
                    setUser({
                        id: userId,
                        username,
                        role,
                        avatar: avatar || '',
                        addresses: addressesStr ? JSON.parse(addressesStr) : []
                    });
                }
            } catch (error) {
                console.error("Error loading auth data", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadStorageData();
    }, []);

    const logout = async () => {
        setToken(null);
        setUser(null);

        try {
            await AsyncStorage.multiRemove([
                'token', 
                'username', 
                'role', 
                'userId',
                'addresses',
                'avatar'
            ]);
        } catch (error) {
            console.error("Error clearing local storage:", error);
        }
    };

    const switchActiveAddress = async (selectedAddressId) => {
        if (!user || !token) return;
        try {
            const response = await AuthenticatedFetch(`/api/users/${user.id}/addresses/${selectedAddressId}/active`, token, {
                method: 'PATCH'
            });
            if (!response.ok) throw new Error("Failed to update active address");
            const updatedAddresses = user.addresses.map(addr => ({
                ...addr,
                isActive: addr.id === selectedAddressId
            }));
            setUser({ ...user, addresses: updatedAddresses });
            await AsyncStorage.setItem('addresses', JSON.stringify(updatedAddresses));
        } catch (error) {
            console.error("Error setting active address:", error);
        }
    };

    const login = async (username, password, role) => {
        try {
            const endpoint = role === 'owner' ? '/api/owner-tokens' : '/api/tokens';
            const response = await fetch(`${API_URL}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(data.error?.message || "Login failed");

            const jwtToken = data.token;
            const userId = data.id.toString();
            if (!jwtToken) throw new Error("No token returned");

            setToken(jwtToken);

            let avatar = '';
            let addresses = [];
            try {
                const details = await fetchUserDetails(role, userId, jwtToken);
                avatar = details.image || '';
                addresses = details.addresses || [];
            } catch (err) {
                console.warn("Could not fetch details", err);
            }

            setUser({ id: userId, username, role, avatar, addresses });
            try {
                await AsyncStorage.setItem('token', jwtToken);
                await AsyncStorage.setItem('username', username);
                await AsyncStorage.setItem('role', role);
                await AsyncStorage.setItem('userId', userId);
                await AsyncStorage.setItem('addresses', JSON.stringify(addresses));
                if (avatar) {
                    await AsyncStorage.setItem('avatar', avatar);
                }
            } catch (storageError) {
                console.error("Error saving data to async storage:", storageError);
            }
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    return (
        <AuthContext.Provider value={{ user, token, isLoading, logout, login, switchActiveAddress, setUser, setToken }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);