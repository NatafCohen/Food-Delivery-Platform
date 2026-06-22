import React, { createContext, useState, useContext, useEffect } from 'react';
import { API_URL } from '../apiConfig';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch'; 

// create the context that will hold our global user state
const AuthContext = createContext(null);

// function to grab the user's extra details
const fetchUserDetails = async (role, userId) => {
    // point to the right API depending on whether they are an owner or a user
    const detailsEndpoint = role === 'owner' ? `/api/owners/${userId}` : `/api/users/${userId}`;
    const response = await AuthenticatedFetch(detailsEndpoint);
    if (!response.ok) throw new Error("Failed to fetch user details");
    return await response.json();
};

// wrapper component for the entire app so every page knows who is logged in
export const AuthProvider = ({ children }) => {
    // keeping track of who the user is, their security token, and if we are currently loading their data
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initializeAuth = async () => {
            const storedToken = sessionStorage.getItem('token');
            const storedUsername = sessionStorage.getItem('username');
            const storedRole = sessionStorage.getItem('role');
            const storedId = sessionStorage.getItem('userId'); 
            // if we found their old session info, try to log them back in
            if (storedToken && storedUsername) {
                setToken(storedToken);
                try {
                    // fetch their newest data from the server
                    const data = await fetchUserDetails(storedRole, storedId);
                    setUser({ 
                        id: storedId, 
                        username: storedUsername, 
                        role: storedRole, 
                        avatar: data.image || '',
                        addresses: data.addresses || []
                    });
                } catch (err) {
                    // if the server fails, use what we had saved locally
                    setUser({ 
                        id: storedId, 
                        username: storedUsername, 
                        role: storedRole, 
                        avatar: sessionStorage.getItem('avatar') || '',
                        addresses: []
                    });
                }
            }
            setLoading(false);
        };

        initializeAuth();
    }, []);

    // wipe everything clean when they want to log out
    const logout = () => {
        setToken(null);
        setUser(null);
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('username');
        sessionStorage.removeItem('avatar'); 
        sessionStorage.removeItem('role');    
        sessionStorage.removeItem('userId');  
    };

    // updating which address the user currently wants their food sent to
    const switchActiveAddress = async (selectedAddressId) => {
        if (!user) return;
        try {
            // tell the server which address is now the main one
            const response = await AuthenticatedFetch(`/api/users/${user.id}/addresses/${selectedAddressId}/active`, {
                method: 'PATCH'
            });
            if (!response.ok) throw new Error("Failed to update active address on server");
            // update our local react state so the UI changes instantly without needing a refresh
            const updatedAddresses = user.addresses.map(addr => ({
                ...addr,
                isActive: addr.id === selectedAddressId
            }));
            setUser({ ...user, addresses: updatedAddresses });
        } catch (error) {
            console.error("Error setting active address:", error);
            alert("wasn't able to switch adresses please try again later");
        }
    };

    // function that takes their username/password and talks to the server
    const login = async (username, password, role) => {
        try {
            const endpoint = role === 'owner' ? '/api/owner-tokens' : '/api/tokens';
            const response = await fetch(`${API_URL}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            const data = await response.json().catch(() => ({}));
            // if the server says "wrong password", throw an error so the login page can show a warning
            if (!response.ok) throw new Error(data.error?.message || "Login failed");
            // grab the golden keys from the server
            const jwtToken = data.token;
            const userId = data.id;
            if (!jwtToken) throw new Error("No token returned from server");
            // stash them in the browser's session storage so they survive page refreshes
            sessionStorage.setItem('token', jwtToken);
            sessionStorage.setItem('username', username);
            sessionStorage.setItem('role', role);
            sessionStorage.setItem('userId', userId); 
            setToken(jwtToken);

            let avatar = '';
            let addresses = [];

            try {
                const details = await fetchUserDetails(role, userId);
                avatar = details.image || '';
                addresses = details.addresses || [];
            } catch (err) {
                console.warn("Could not fetch details", err);
            }
            // save the avatar locally too, and update the global user state
            sessionStorage.setItem('avatar', avatar);
            setUser({ id: userId, username, role, avatar, addresses });
            return { success: true };

        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    return (
        // wrap the whole app and passes down all these functions so any component can use them
        <AuthContext.Provider value={{ user, token, logout, login, switchActiveAddress, setUser, setToken }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);