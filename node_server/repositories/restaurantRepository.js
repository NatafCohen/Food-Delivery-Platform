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

export const createRestaurant = (restaurant) => {
    return storage.add('restaurants', restaurant);
};

export const updateRestaurant = (id, updatedData) => {
    return storage.update('restaurants', id, updatedData);
};

export const deleteRestaurant = (id) => {
    return storage.delete('restaurants', id);
};

export const getAllRestaurants = () => {
    return storage.filter('restaurants', () => true);    
};

export const getRestaurantById = (id) => {
    return storage.find('restaurants', r => r.id === id);    
};

export const getRestaurantByOwnerId = (ownerID) => {
    return storage.filter('restaurants', r => r.owner === ownerID);    
};

export const getRestaurantByCategory = (category) => {
    return storage.filter('restaurants', r => {
        if (Array.isArray(r.categories)) {
            return r.categories.includes(category);
        }        
    });   
};