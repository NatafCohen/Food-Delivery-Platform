// Base storage interface 
// Defines required methods that all storage implementations must implement
export class StorageInterface {
    add(collection, item) {
        throw new Error("Method 'add' must be implemented");
    }
    update(collection, id, updatedData) {
        throw new Error("Method 'update' must be implemented");
    }
    delete(collection, id) {
        throw new Error("Method 'delete' must be implemented");
    }
    find(collection, predicate) {
        throw new Error("Method 'find' must be implemented");
    }
    filter(collection, predicate) {
        throw new Error("Method 'filter' must be implemented");
    }
    setCollection(collection, newData) {
        throw new Error("Method 'setCollection' must be implemented");
    }
}