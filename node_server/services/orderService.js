import { Order } from '../models/classes/orders.js';
import { appError } from '../middleware/appError.js';
import crypto from 'crypto';
import * as restaurantService from './restaurantService.js';
import * as productService from './productService.js';
import * as orderRepository from '../repositories/orderRepository.js';

// Validates that all products exist in the restaurant menu
const validateProductsInMenu = async (restaurantId, products) => { 
    const restaurantMenu = await productService.getAllProductsByRestaurant(restaurantId); 

    const validProductIds = restaurantMenu.map(product => product.id);

    const allProductsValid = products.every(productId =>
        validProductIds.includes(productId)
    );

    if (!allProductsValid) {
        return new appError(
            "One or more products do not exist in this restaurant's menu",
            400
        );
    }

    return null;
};

// Syncs ordered products with user watched list
const updateUserWatchList = async (userId, products, errorMessage) => {
    try {
        await productService.addMultipleProductsView(userId, products);
        return null;
    } catch (error) {
        if (error instanceof appError) return error;

        return new appError(errorMessage, 500);
    }
};

// Creates a new order 
export const createOrder = async (userId, restaurantId, products) => {
    const restaurant = await restaurantService.getRestaurantById(restaurantId); 

    // ensure restaurant exists
    if (!restaurant) {
        return new appError("Restaurant not found", 404);
    }

    const notValid = await validateProductsInMenu(restaurantId, products); 
    if (notValid) return notValid;

    const newOrderId = crypto.randomUUID();

    const newOrder = new Order(
        newOrderId,
        userId,
        restaurantId,
        products
    );

    await orderRepository.createOrder(newOrder); 

    // sync with user watched list
    const failedToUpdate = await updateUserWatchList(
        userId,
        products,
        "Failed to sync ordered products with C++ watch history"
    );
    if (failedToUpdate) return failedToUpdate;
    return newOrder;
};

// Returns all orders for a specific user
export const getOrdersByUserId = async (userId) => { 
    return await orderRepository.getOrdersByUserId(userId); 
};

// Returns a specific order
export const getOrderById = async (id, userId) => { 
    const order = await orderRepository.getOrderById(id); 
    if (!order) {
        return new appError("Order not found", 404);
    }

    if (order.userId !== userId) {
        return new appError("Unauthorized to access this order", 404);
    }

    return order;
};

// Updates an order
export const updateOrder = async (id, userId, updatedData) => {
    const order = await orderRepository.getOrderById(id); 

    if (!order) {
        return new appError("Order not found", 404);
    }

    if (order.userId !== userId) {
        return new appError("Unauthorized to update this order", 404);
    }

    // if products are being updated, validate them again
    if (updatedData.products && Array.isArray(updatedData.products)) {
        const notValid = await validateProductsInMenu( 
            order.restaurantId,
            updatedData.products
        );

        if (notValid) return notValid;

        const failedToUpdate = await updateUserWatchList(
            userId,
            updatedData.products,
            "Failed to add products to C++ watch history during update"
        );

        if (failedToUpdate) return failedToUpdate;
    }

    return await orderRepository.updateOrder(id, updatedData); }
    // Deletes an order 
export const deleteOrder = async (id, userId) => {
    const order = orderRepository.getOrderById(id);

    if (!order) {
        return new appError("Order not found", 404);
    }

    if (order.userId !== userId) {
        return new appError("Unauthorized to delete this order", 403);
    }

    return await orderRepository.deleteOrder(id);

};