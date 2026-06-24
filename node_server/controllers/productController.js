import { appError } from '../middleware/appError.js';
import * as productService from '../services/productService.js';
import * as restaurantService from '../services/restaurantService.js';

// Returns all products that belong to a restaurant.
export const getMenuByRestaurant = async (req, res, next) => {
    const { id } = req.params;
    try {
        const products = await productService.getAllProductsByRestaurant(id); 
        return res.status(200).json(products);
    } catch (error) {
        return next(error);
    }
};

// Returns detailed information about a specific product.
export const getProductDetails = async (req, res, next) => {
    const { id, pid } = req.params;
    const userId = req.user ? req.user.id : (req.query.userId || req.body.userId);
    try {
        // Verify that the restaurant exists.
        const restaurant = await restaurantService.getRestaurantById(id); 
        if (restaurant instanceof appError) return next(restaurant);

        const product = await productService.getProductById(pid, userId);
        if (product instanceof appError) return next(product);

        return res.status(200).json(product);
    } catch (error) {
        return next(error);
    }
};

// Creates a new product for a restaurant.
export const create = async (req, res, next) => {
    const { id } = req.params;
    const { name, price, description, category, image } = req.body;
    
    // Product name is required.
    if (!name || name.trim() === "") {
        return next(new appError("Product name is required", 400));
    }

    // Validation for category
    const allowedCategories = ['Starters', 'Mains', 'Desserts', 'Drinks'];
    if (!category || !allowedCategories.includes(category)) {
        return next(new appError("Invalid or missing category. Allowed values: Starters, Mains, Desserts, Drinks", 400));
    }
    try {
        // Ensure the restaurant exists before creating a product.
        const restaurant = await restaurantService.getRestaurantById(id);
        if (restaurant instanceof appError) return next(restaurant);
        // Passed category and image to the service
        const newPid = await productService.createProduct(id, name, price, description, category, image);
        if (newPid instanceof appError) return next(newPid);
        // Return the URL of the newly created product.
        res.setHeader('Location', `/api/restaurants/${id}/products/${newPid.id}`);
        return res.status(201).send();
    } catch (error) {
        return next(error);
    }
};

// Updates an existing product.
export const update = async (req, res, next) => {
    const { id, pid } = req.params;
    const updatedData = req.body;
    // If category is being updated, validate it
    if (updatedData.category) {
        const allowedCategories = ['Starters', 'Mains', 'Desserts', 'Drinks'];
        if (!allowedCategories.includes(updatedData.category)) {
            return next(new appError("Invalid category. Allowed values: Starters, Mains, Desserts, Drinks", 400));
        }
    }
    try {
        const product = await productService.updateProduct(pid, updatedData);
        if (product instanceof appError) return next(product);
        return res.status(204).send();
    } catch (error) {
        return next(error);
    }
};

// Deletes a product from a restaurant.
export const remove = async (req, res, next) => {
    const { id, pid } = req.params;
    try {
        const restaurant = await restaurantService.getRestaurantById(id); 
        if (restaurant instanceof appError) return next(restaurant);

        const product = await productService.deleteProduct(pid);
        if (product instanceof appError) return next(product);

        return res.status(204).send();
    } catch (error) {
        return next(error);
    }
};