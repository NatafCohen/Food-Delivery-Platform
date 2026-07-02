import { API_URL } from '../apiConfig';

// a wrapper around the standard fetch so we don't have to manually add the token every time
export const AuthenticatedFetch = async (endpoint, token, options = {}) => {
    const url = endpoint.startsWith('http') 
        ? endpoint 
        : `${API_URL.trim()}${endpoint}`;

    // set up the default headers, and if we got a token, slap it on there
    const headers = {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token.trim()}` }),
        ...options.headers,
    };

    try {
        return await fetch(url, { ...options, headers });
    } catch (error) {
        console.error("AuthenticatedFetch failed:", error);
        throw error;
    }
};