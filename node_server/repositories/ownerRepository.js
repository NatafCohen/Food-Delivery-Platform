/*
 * Generic repository layer for the "owner" entity.
 * Handles communication with storage.
 * All operations delegate to a shared storage interface using a fixed collection name.
 * This layer keeps persistence logic decoupled from business logic.
 */

let storage = null;

export const initOwnerRepository = (storageInstance) => {
    storage = storageInstance;
};

export const addOwner = async (owner) => {
    return await storage.add('owners', owner);
};

export const deleteOwner = async (id) => {
    return await storage.delete('owners', id);
};

export const updateOwner = async (id, updatedData) => {
    return await storage.update('owners', id, updatedData);
};

export const getOwnerById = async (id) => {
    return await storage.find('owners', o => o.id === id);
};

export const getOwnerByUserName = async (username) => {
    return await storage.find('owners', o => o.name === username);
};