import { Restaurant } from '../models/classes/restaurants.js';
import * as restaurantRepository from '../repositories/restaurantRepository.js';
import * as productRepository from '../repositories/productRepository.js';
import crypto from 'crypto';
import { appError } from '../middleware/appError.js';
import { calculateDistance } from '../utils/distanceCalculator.js';
import { isRestaurantOpen } from '../utils/isRestaurantOpen.js';

// Returns all restaurants (sorted by proximity if location is provided)
export const getAllRestaurants = async (userLat, userLng) => { 
    let restaurants = await restaurantRepository.getAllRestaurants();

    if (userLat && userLng) {
        const lat1 = parseFloat(userLat);
        const lon1 = parseFloat(userLng);
        const restaurantsWithDistance = restaurants.map(restaurant => {
            let distance = null;
            if (restaurant.location && restaurant.location.lat && restaurant.location.lng) {
                distance = calculateDistance(
                    lat1,
                    lon1,
                    restaurant.location.lat,
                    restaurant.location.lng
                );
            }
            return { ...restaurant, distance };
        });
        restaurantsWithDistance.sort((a, b) => {
            if (a.distance === null) return 1;
            if (b.distance === null) return -1;
            return a.distance - b.distance;
        });
        return restaurantsWithDistance;
    }
    return restaurants;
};

export const getOpenRestaurants = async (userLat, userLng) => { 
    const allRestaurants = await getAllRestaurants(userLat, userLng);
    return allRestaurants.filter(restaurant => isRestaurantOpen(restaurant.openingHours));
};

// Returns a restaurant by id
export const getRestaurantById = async (id) => { 
    const restaurant = await restaurantRepository.getRestaurantById(id);

    if (!restaurant) {
        return new appError("Restaurant not found", 404);
    }

    return restaurant;
};

// Returns all restaurants by owner
export const getRestaurantByOwnerId = async (ownerID) => { 
    return await restaurantRepository.getRestaurantByOwnerId(ownerID);
};

export const getRestaurantByCategory = async (category) => { 
    return await restaurantRepository.getRestaurantByCategory(category);
};

// Creates a new restaurant
export const createRestaurant = async (name, address, location, ownerID, openingHours, image, categories) => { 
    const newId = crypto.randomUUID();
    const newRestaurant = new Restaurant(newId, name, address, location, ownerID, openingHours, image, categories);
    return await restaurantRepository.createRestaurant(newRestaurant);
};

// Updates restaurant data
export const updateRestaurant = async (id, updatedData) => { 
    const updated = await restaurantRepository.updateRestaurant(id, updatedData);

    if (!updated) {
        return new appError("Restaurant not found", 404);
    }

    return updated;
};

// Deletes restaurant and its related products
export const deleteRestaurant = async (id) => { 
    const deleted = await restaurantRepository.deleteRestaurant(id);

    if (!deleted) {
        return new appError("Restaurant not found", 404);
    }
    // delete products of this restaurant
    await productRepository.deleteProductsByRestaurantId(id);

    return deleted;
};