import { API_URL } from '../apiConfig';

export const AuthenticatedFetch = async (endpoint, token, options = {}) => {
    const url = `${API_URL.trim()}${endpoint}`;
    const headers = {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers,
    };

    try {
        return await fetch(url, { ...options, headers });
    } catch (error) {
        console.error("AuthenticatedFetch failed:", error);
        throw error;
    }
};