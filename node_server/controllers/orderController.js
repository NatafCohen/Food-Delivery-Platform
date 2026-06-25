import { appError } from '../middleware/appError.js';
import * as orderService from '../services/orderService.js'; 

// Validates that the request contains a restaurant ID and at least one product.
const validateOrderBody = (body) => {
    const { restaurantId, products } = body;
    if (!restaurantId || !products || !Array.isArray(products) || products.length === 0) {
        return new appError("Restaurant ID and a non-empty products array are required", 400);
    }
    return null;
};

// Creates a new order for the authenticated user.
export const createOrder = async (req, res, next) => {
    const userId = req.user.id;
    const { restaurantId, products } = req.body;
    const notValid = validateOrderBody(req.body);
    if (notValid) return next(notValid);
    try {
        const newOrder = await orderService.createOrder(userId, restaurantId, products);
        if (newOrder instanceof appError) {
            return next(newOrder);
        }
        // Expose the URL of the newly created resource.
        res.setHeader('Location', `/api/orders/${newOrder.id}`);
        return res.status(201).send();
    } catch (error) {
        if (error instanceof appError) {
            return next(error);
        }
        return next(new appError("Failed to sync ordered products with C++ watch history", 500));
    }
};

// Returns all orders belonging to the authenticated user.
export const getUserOrders = async (req, res, next) => { 
    const userId = req.user.id; 
    try {
        const userOrders = await orderService.getOrdersByUserId(userId); 
        return res.status(200).json(userOrders);
    } catch (error) {
        return next(error);
    }
};

// Returns a specific order if it belongs to the user.
export const getById = async (req, res, next) => {
    const { id } = req.params;
    const userId = req.user.id; 
    try {
        const order =  await orderService.getOrderById(id, userId);
        if (order instanceof appError) return next(order);
        return res.status(200).json(order);
    } catch (error) {
        return next(error);
    }
};

// Updates an existing order.
export const update = async (req, res, next) => {
    const { id } = req.params;
    const userId = req.user.id;
    const updatedData = req.body; 
    try {
        const order = await orderService.updateOrder(id, userId, updatedData);
        if (order instanceof appError) return next(order);
        return res.status(204).send();
    } catch (error) {
        return next(error);
    }
};

// Deletes an existing order.
export const remove = async (req, res, next) => {
    const { id } = req.params;
    const userId = req.user.id;
    try {
        const order = await orderService.deleteOrder(id, userId);
        if (order instanceof appError) return next(order);
        return res.status(204).send();
    } catch (error) {
        return next(error);
    }
};