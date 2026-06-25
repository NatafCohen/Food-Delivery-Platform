import * as searchService from '../services/searchService.js';
import { appError } from '../middleware/appError.js';

// Performs a search across all products/restaurants.
export const executeSearch = async (req, res, next) => {
    const { query } = req.params;

    try {
        const results = await searchService.searchAll(query); 
        if (results instanceof appError) return next(results);
        return res.status(200).json(results);
    } catch (error) {
        return next(error);
    }
};