import * as searchRepository from '../repositories/searchRepository.js';
import { appError } from '../middleware/appError.js';

// Performs global search across restaurant/products
export const searchAll = async (query) => { 
    // empty query returns no results
    if (!query || query.trim() === "") {
        return [];
    }

    try {
        const results = await searchRepository.searchAll(query); 

        // safety check for repository failure
        if (!results) {
            return new appError("Search service unavailable", 503);
        }

        return results;
    } catch (error) {
        return new appError("Failed to perform search", 500);
    }
};