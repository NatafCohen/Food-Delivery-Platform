import { Product } from '../models/classes/products.js';
import * as productRepository from '../repositories/productRepository.js';
import crypto from 'crypto';
import { appError } from '../middleware/appError.js';
import * as cppServer from '../servers/cppServer.js';
import { mapUserUuidToInt, mapProductUuidToInt } from '../servers/tcpHelper.js';

// Returns all products for a specific restaurant
export const getAllProductsByRestaurant = async (restaurantId) => { 
    return await productRepository.getProductsByRestaurantId(restaurantId); 
};

// Returns product by id and add product to user watched list
export const getProductById = async (id, userId) => {
    const product = await productRepository.getProductById(id); 
    if (!product) {
        return new appError("Product not found", 404);
    }
    // if user exists add product to its watched list
    if (userId) {
        try {
            await addProductView(userId, id);
        } catch (error) {
            console.error(
                `Failed to sync view for product ${id} with C++:`,
                error.message
            );
        }
    }

    return product;
};

// Creates a new product for a restaurant
export const createProduct = async (restaurantId, name, price, description, category, image) => { 
    const newId = crypto.randomUUID();
    const newProduct = new Product(
        newId,
        restaurantId,
        name,
        price,
        description,
        category,
        image || '/images/defaultProduct.png'
    );
    return await productRepository.createProduct(newProduct); 
};

// Updates product data
export const updateProduct = async (id, updatedData) => { 
    const updated = await productRepository.updateProduct(id, updatedData); 
    if (!updated) {
        return new appError("Product not found", 404);
    }
    return updated;
};

// Deletes a product
export const deleteProduct = async (id) => { 
    const deleted = await productRepository.deleteProduct(id); 
    if (!deleted) {
        return new appError("Product not found", 404);
    }
    return deleted;
};

// adds multiple products to user watched list
export const addMultipleProductsView = async (userId, products) => {
    const results = [];

    for (const productId of products) {
        const response = await addProductView(userId, productId);
        if (response instanceof appError) {
            return response;
        }
        results.push(response);
    }

    return results;
};

// adds single product to user watched list
export const addProductView = async (userId, productId) => {
    const product = await productRepository.getProductById(productId); 
    if (!product) {
        return new appError("Product not found", 404);
    }
    const intUserId = mapUserUuidToInt(userId);
    const intProductId = mapProductUuidToInt(productId);

    // try patch first
    const patchResponse = await cppServer.sendTCPCommand(
        `patch ${intUserId} ${intProductId}`
    );
    // if patch fails, send post
    if (!patchResponse.success) {
        await cppServer.sendTCPCommand(
            `post ${intUserId} ${intProductId}`
        );
    }
    return patchResponse;
};
// Removes product from user watched list
export const removeProductView = async (userId, productId) => {
    const intUserId = mapUserUuidToInt(userId);
    const intProductId = mapProductUuidToInt(productId);
    await cppServer.sendTCPCommand(
        `delete ${intUserId} ${intProductId}`
    );
};