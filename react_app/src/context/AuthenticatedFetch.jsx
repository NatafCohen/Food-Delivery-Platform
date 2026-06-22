import { API_URL } from '../apiConfig';

// wrapper around the standard browser fetch that automatically attaches our security token to every request
export const AuthenticatedFetch = async (endpoint, options = {}) => {
    // grab the token from the sessionStorage
    const token = sessionStorage.getItem('token');
    // piece together the full web address
    const url = `${API_URL.trim()}${endpoint}`;
    // set up the headers for the request
    const headers = {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers,
    };

    try {
        // execute the network request with our new headers
        const response = await fetch(url, { ...options, headers });
        return response;
    } catch (error) {
        console.error("AuthenticatedFetch failed:", error);
        throw error;
    }
};