import * as restaurantRepository from '../repositories/restaurantRepository.js';
import { appError } from './appError.js';

// ensures that the authenticated user is the actual owner of the restaurant
export const authorizeRestaurantOwner = async (req, res, next) => {
    const restaurantId = req.params.id;
    // fetch the restaurant record directly from the repository
    const restaurant = await restaurantRepository.getRestaurantById(restaurantId);

    if (!restaurant) {
        return next(new appError("Restaurant not found", 404));
    }

    if (restaurant.owner !== req.user.id) {
        return next(new appError("Forbidden", 403));
    }
    // attach the restaurant object to the request for the controller to use
    req.restaurant = restaurant;

    next();
};