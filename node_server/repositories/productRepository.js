/*
 * Generic repository layer for the "product" entity.
 * Handles communication with storage.
 * All operations delegate to a shared storage interface using a fixed collection name.
 * This layer keeps persistence logic decoupled from business logic.
 */

let storage = null;

export const initProductRepository = (storageInstance) => {
    storage = storageInstance; 
};

export const createProduct = (product) => {
    return storage.add('products', product);
};

export const updateProduct = (id, updatedData) => {
    return storage.update('products', id, updatedData);
};

export const deleteProduct = (id) => {
    return storage.delete('products', id);
};

export const getProductsByRestaurantId = (restaurantId) => {
    return storage.filter('products', p => p.restaurantId === restaurantId);
};

export const getProductById = (id) => {
    return storage.find('products', p => p.id === id);
};

export const getAllProducts = () => {
    return storage.filter('products', () => true);    
};

export const deleteProductsByRestaurantId = (restaurantId) => {
    const remainingProducts = storage.filter('products', p => p.restaurantId !== restaurantId);
    storage.setCollection('products', remainingProducts);

};