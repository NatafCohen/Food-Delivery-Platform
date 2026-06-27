import { API_URL } from '../apiConfig';

export const AuthenticatedFetch = async (endpoint, token, options = {}) => {
    const url = endpoint.startsWith('http') 
        ? endpoint 
        : `${API_URL.trim()}${endpoint}`;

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