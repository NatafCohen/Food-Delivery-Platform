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

export const createOrder = (order) => {
    return storage.add('orders', order);
};

export const updateOrder = (id, updatedData) => {
    return storage.update('orders', id, updatedData);
};

export const deleteOrder = (id) => {
    return storage.delete('orders', id);
};

export const getOrdersByUserId = (userId) => {
    return storage.filter('orders', order => order.userId === userId);
};

export const getOrderById = (id) => {
    return storage.find('orders', o => o.id === id);
};