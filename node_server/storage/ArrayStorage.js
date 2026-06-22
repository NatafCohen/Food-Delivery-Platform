import { StorageInterface } from './StorageInterface.js';

// Array-based implementation of StorageInterface 
export class ArrayStorage extends StorageInterface {
    constructor() {
        super();
        // In-memory data store for all collections
        this.data = {
            users: [],
            restaurants: [],
            products: [],
            orders: [],
            owners: []
        };
    }

    // Adds a new item to a collection
    add(collection, item) {
        this.data[collection].push(item);
        return item;
    }

    // Updates an existing item by id (shallow merge)
    update(collection, id, updatedData) {
        const index = this.data[collection].findIndex(item => item.id === id);

        if (index !== -1) {
            Object.assign(this.data[collection][index], updatedData);
            return this.data[collection][index];
        }

        return null;
    }

    // Deletes an item by id
    delete(collection, id) {
        const index = this.data[collection].findIndex(item => item.id === id);
        if (index !== -1) {
            return this.data[collection].splice(index, 1)[0];
        }

        return null;
    }

    // Finds a single item matching a condition
    find(collection, Criteria) {
        return this.data[collection].find(Criteria) || null;
    }

    // Returns all items matching a condition
    filter(collection, Criteria) {
        return this.data[collection].filter(Criteria);
    }

    // Replaces entire collection data
    setCollection(collection, newData) {
        this.data[collection] = newData;
    }
}