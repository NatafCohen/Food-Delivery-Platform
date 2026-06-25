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

export const createProduct = async (product) => {
    return await storage.add('products', product);
};

export const updateProduct = async (id, updatedData) => {
    return await storage.update('products', id, updatedData);
};

export const deleteProduct = async (id) => {
    return await storage.delete('products', id);
};

export const getProductsByRestaurantId = async (restaurantId) => {
    return await storage.filter('products', p => p.restaurantId === restaurantId);
};

export const getProductById = async (id) => {
    return await storage.find('products', p => p.id === id);
};

export const getAllProducts = async () => {
    return await storage.filter('products', () => true);    
};

export const deleteProductsByRestaurantId = async (restaurantId) => {
    const remainingProducts = storage.filter('products', p => p.restaurantId !== restaurantId);
    await storage.setCollection('products', remainingProducts);

};