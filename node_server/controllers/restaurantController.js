import { appError } from '../middleware/appError.js';
import * as restaurantService from '../services/restaurantService.js';
import { isRestaurantOpen } from '../utils/isRestaurantOpen.js';

// function to inject real time operational status into the restaurant object
const addOpenStatus = (restaurant) => {
    const status = isRestaurantOpen(restaurant.openingHours);
    return {
        ...restaurant,
        isOpen: status.isOpen,
        closingSoon: status.closingSoon
    };
};

// Returns all restaurants
export const getAll = async (req, res, next) => { 
    try {
        const { lat, lng } = req.query;
        const restaurants = await restaurantService.getAllRestaurants(lat, lng); 
        const restaurantsWithStatus = restaurants.map(addOpenStatus);
        return res.status(200).json(restaurantsWithStatus);
    } catch (error) {
        return next(error);
    }
};

// Returns details of a specific restaurant.
export const getById = async (req, res, next) => { 
    const { id } = req.params;
    try {
        const restaurant = await restaurantService.getRestaurantById(id);
        if (restaurant instanceof appError) return next(restaurant);
        return res.status(200).json(addOpenStatus(restaurant));
    } catch (error) {
        return next(error);
    }
};

// Creates a new restaurant.
export const create = async (req, res, next) => {
    const { name, address, location, openingHours, image, categories } = req.body;
    
    // Both name and address are required fields.
    if (!name || name.trim() === "" || !address || address.trim() === "") {
        return next(new appError("Name and Address are required", 400));
    }
    
    if (!location || typeof location.lat === 'undefined' || typeof location.lng === 'undefined') {
        return next(new appError("Location with lat and lng is required", 400));
    }
    const parsedLat = parseFloat(location.lat);
    const parsedLng = parseFloat(location.lng);

    if (isNaN(parsedLat) || parsedLat < -90 || parsedLat > 90) {
        return next(new appError("Latitude (lat) must be a valid number between -90 and 90", 400));
    }
    if (isNaN(parsedLng) || parsedLng < -180 || parsedLng > 180) {
        return next(new appError("Longitude (lng) must be a valid number between -180 and 180", 400));
    }

    if (!categories || !Array.isArray(categories) || categories.length === 0) {
        return next(new appError("At least one category is required.", 400));
    }
    try {
        const ownerId = req.user.id;
        const parsedLocation = {
            lat: parsedLat,
            lng: parsedLng
        };
        
        const restaurant = await restaurantService.createRestaurant(
            name,
            address,
            parsedLocation,
            ownerId,
            openingHours,
            image,
            categories
        );
        
        if (restaurant instanceof appError) {
            return next(restaurant);
        }
        
        res.setHeader('Location', `/api/restaurants/${restaurant.id}`);
        return res.status(201).send();
    } catch (error) {
        return next(error);
    }
};

// Updates an existing restaurant.
export const update = async (req, res, next) => {
    const { id } = req.params;
    const updatedData = req.body;

    if (updatedData.location) {
        if (typeof updatedData.location.lat === 'undefined' || typeof updatedData.location.lng === 'undefined') {
            return next(new appError("Location must include lat and lng", 400));
        }
        
        const parsedLat = parseFloat(updatedData.location.lat);
        const parsedLng = parseFloat(updatedData.location.lng);

        if (isNaN(parsedLat) || parsedLat < -90 || parsedLat > 90) {
            return next(new appError("Latitude (lat) must be a valid number between -90 and 90", 400));
        }
        if (isNaN(parsedLng) || parsedLng < -180 || parsedLng > 180) {
            return next(new appError("Longitude (lng) must be a valid number between -180 and 180", 400));
        }

        updatedData.location = {
            lat: parsedLat,
            lng: parsedLng
        };
    }

    try {
        const restaurant = await restaurantService.updateRestaurant(id, updatedData);
        if (restaurant instanceof appError) return next(restaurant);
        return res.status(204).send();
    } catch (error) {
        return next(error);
    }
};

// Deletes a restaurant.
export const remove = async (req, res, next) => {
    const { id } = req.params;
    try {
        const restaurant = await restaurantService.deleteRestaurant(id);
        if (restaurant instanceof appError) return next(restaurant);
        
        return res.status(204).send();
    } catch (error) {
        return next(error);
    }
};

// filters open restaurants
export const getOpenOnly = async (req, res, next) => { 
    try {
        const { lat, lng } = req.query;
        const openRestaurants = await restaurantService.getOpenRestaurants(lat, lng); 
        return res.status(200).json(openRestaurants.map(addOpenStatus));
    } catch (error) {
        return next(error);
    }
};

// filters by category
export const getByCategory = async (req, res, next) => { 
    try {
        const { category } = req.params;
        const Restaurants = await restaurantService.getRestaurantByCategory(category); 
        const restaurantsWithStatus = Restaurants.map(addOpenStatus);
        return res.status(200).json(restaurantsWithStatus);
    } catch (error) {
        return next(error);
    }
};