import * as productService from '../services/productService.js';
import { appError } from './appError.js';

// ensures that the product being accessed actually belongs to the restaurant specified in the URL params
export const authorizeProductBelongsToRestaurant = async (req, res, next) => {
    const { id, pid } = req.params;

    try {
        // fetch product from service layer
        const product = await productService.getProductById(pid);

        if (!product) {
            return next(new appError("Product not found", 404));
        }

        if (product.restaurantId !== id) {
            return next(new appError("Product does not belong to this restaurant", 403));
        }
        // attach product to request object so next functions can use it without re-fetching
        req.product = product;

        next();

    } catch (error) {
        return next(error);
    }
};