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

export const addUser = (user) => {
    return storage.add('users', user);
};

export const deleteUser = (id) => {
    return storage.delete('users', id);
};

export const updateUser = (id, updatedData) => {
    return storage.update('users', id, updatedData);
};

export const getUserById = (id) => {
    return storage.find('users', u => u.id === id);
};

export const getUserByUsername = (username) => {
    return storage.find('users', u => u.name === username);
};