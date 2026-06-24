/*
 * Generic repository layer for the "restaurant" entity.
 * Handles communication with storage.
 * All operations delegate to a shared storage interface using a fixed collection name.
 * This layer keeps persistence logic decoupled from business logic.
 */

let storage = null;

export const initRestaurantRepository = (storageInstance) => {
    storage = storageInstance;
};

export const createRestaurant = async (restaurant) => {
    return await storage.add('restaurants', restaurant);
};

export const updateRestaurant = async (id, updatedData) => {
    return await storage.update('restaurants', id, updatedData);
};

export const deleteRestaurant = async (id) => {
    return await storage.delete('restaurants', id);
};

export const getAllRestaurants = async () => {
    return await storage.filter('restaurants', () => true);    
};

export const getRestaurantById = async (id) => {
    return await storage.find('restaurants', r => r.id === id);    
};

export const getRestaurantByOwnerId = async (ownerID) => {
    return await storage.filter('restaurants', r => r.owner === ownerID);    
};

export const getRestaurantByCategory = async (category) => {
    return await storage.filter('restaurants', r => {
        if (Array.isArray(r.categories)) {
            return r.categories.includes(category);
        }        
    });   
};