import { StorageInterface } from './StorageInterface.js';
import { User } from '../models/mongo/users.js';
import { Owner } from '../models/mongo/owners.js';
import { Restaurant } from '../models/mongo/restaurants.js';
import { Product } from '../models/mongo/products.js';
import { Order } from '../models/mongo/orders.js';

export class MongoStorage extends StorageInterface {
    constructor() {
        super();
        this.models = {
            users: User,
            restaurants: Restaurant,
            products: Product,
            orders: Order,
            owners: Owner
        };
    }

    _getModel(collection) {
        const Model = this.models[collection];
        if (!Model) {
            throw new Error(`Collection '${collection}' does not exist in MongoStorage`);
        }
        return Model;
    }


async add(collection, item) {
    const Model = this._getModel(collection);
    const result = await Model.create(item);
    return result.toObject(); 
}

async update(collection, id, updatedData) {
    const Model = this._getModel(collection);
    const updatedItem = await Model.findOneAndUpdate(
        { id: id }, 
        updatedData, 
        { new: true }
    );
    return updatedItem ? updatedItem.toObject() : null; 
}

async delete(collection, id) {
    const Model = this._getModel(collection);
    const deletedItem = await Model.findOneAndDelete({ id: id });
    return deletedItem ? deletedItem.toObject() : null; 
}

async find(collection, Criteria) {
    const Model = this._getModel(collection);
    if (typeof Criteria === 'function') {
        const allItems = await Model.find({});
        const plainItems = allItems.map(doc => doc.toObject());
        return plainItems.find(Criteria) || null;
    }
    const doc = await Model.findOne(Criteria);
    return doc ? doc.toObject() : null; 
}

async filter(collection, Criteria) {
    const Model = this._getModel(collection);
    if (typeof Criteria === 'function') {
        const allItems = await Model.find({});
        const plainItems = allItems.map(doc => doc.toObject());
        return plainItems.filter(Criteria);
    }
    const docs = await Model.find(Criteria);
    return docs.map(doc => doc.toObject()); 
}

async setCollection(collection, newData) {
        const Model = this._getModel(collection);
        await Model.deleteMany({});
        if (newData && newData.length > 0) {
            await Model.insertMany(newData);
        }
    }
}