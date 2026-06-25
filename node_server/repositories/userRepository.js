/*
 * Generic repository layer for the "user" entity.
 * Handles communication with storage.
 * All operations delegate to a shared storage interface using a fixed collection name.
 * This layer keeps persistence logic decoupled from business logic.
 */

let storage = null;

export const initUserRepository = (storageInstance) => {
    storage = storageInstance;
};

export const addUser = async (user) => {
    return await storage.add('users', user);
};


export const deleteUser = async (id) => {
    return await storage.delete('users', id);
};

export const updateUser = async (id, updatedData) => {
    return await storage.update('users', id, updatedData);
};

export const getUserById = async (id) => {
    return await storage.find('users', u => u.id === id);
};

export const getUserByUsername = async (username) => {
    return await storage.find('users', u => u.name === username);

};