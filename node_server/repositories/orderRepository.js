/*
 * Generic repository layer for the "orders" entity.
 * Handles communication with storage.
 * All operations delegate to a shared storage interface using a fixed collection name.
 * This layer keeps persistence logic decoupled from business logic.
 */

let storage = null;

export const initOrderRepository = (storageInstance) => {
    storage = storageInstance;
};

export const createOrder = async (order) => {
    return await storage.add('orders', order);
};

export const updateOrder = async (id, updatedData) => {
    return await storage.update('orders', id, updatedData);
};

export const deleteOrder = async (id) => {
    return await storage.delete('orders', id);
};

export const getOrdersByUserId = async (userId) => {
    return await storage.filter('orders', order => order.userId === userId);
};

export const getOrderById = async (id) => {
    return await storage.find('orders', o => o.id === id);
};