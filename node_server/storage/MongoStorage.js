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
        return await Model.create(item);
    }


    async update(collection, id, updatedData) {
        const Model = this._getModel(collection);
        const updatedItem = await Model.findOneAndUpdate(
            { id: id }, 
            updatedData, 
            { new: true }
        );
        return updatedItem;
    }

    async delete(collection, id) {
        const Model = this._getModel(collection);
        return await Model.findOneAndDelete({ id: id });
    }

    async find(collection, Criteria) {
        const Model = this._getModel(collection);
        if (typeof Criteria === 'function') {
            const allItems = await Model.find({});
            return allItems.find(Criteria) || null;
        }
        return await Model.findOne(Criteria);
    }

    async filter(collection, Criteria) {
        const Model = this._getModel(collection);
        if (typeof Criteria === 'function') {
            const allItems = await Model.find({});
            return allItems.filter(Criteria);
        }
        return await Model.find(Criteria);
    }

    async setCollection(collection, newData) {
        const Model = this._getModel(collection);
        await Model.deleteMany({});
        if (newData && newData.length > 0) {
            await Model.insertMany(newData);
        }
    }
}