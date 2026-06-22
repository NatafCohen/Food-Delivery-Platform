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

export const addOwner = (owner) => {
    return storage.add('owners', owner);
};

export const deleteOwner = (id) => {
    return storage.delete('owners', id);
};

export const updateOwner = (id, updatedData) => {
    return storage.update('owners', id, updatedData);
};

export const getOwnerById = (id) => {
    return storage.find('owners', o => o.id === id);
};

export const getOwnerByUserName = (username) => {
    return storage.find('owners', o => o.name === username);
};