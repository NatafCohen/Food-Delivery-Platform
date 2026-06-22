import express from 'express';
import * as restaurantController from '../controllers/restaurantController.js';
import { authenticate, authorizeOwner, authorizeUser } from '../middleware/authMiddleware.js';
import { authorizeRestaurantOwner } from '../middleware/authorizeRestaurantOwner.js';
import { authorizeProductBelongsToRestaurant } from '../middleware/authorizeProductBelongsToRestaurant.js';
import * as productController from '../controllers/productController.js';

const router = express.Router();

router.route('/')
    // GET /api/restaurants 
    .get(restaurantController.getAll)
    // POST /api/restaurants    
    .post(authenticate, authorizeOwner,restaurantController.create);

router.route('/:id')
    // GET /api/restaurants/:id   
    .get(restaurantController.getById)
    // PATCH /api/restaurants/:id 
    .patch(authenticate, authorizeOwner, authorizeRestaurantOwner, restaurantController.update)
    // DELETE /api/restaurants/:id
    .delete(authenticate, authorizeOwner, authorizeRestaurantOwner, restaurantController.remove);

router.route('/:id/products')
    // GET /api/restaurants/:id/products
    .get(productController.getMenuByRestaurant)
     // POST /api/restaurants/:id/products
    .post(authenticate, authorizeOwner, authorizeRestaurantOwner, productController.create);

router.route('/:id/products/:pid')
    // GET /api/restaurants/:id/products/:pid
    .get(authenticate, authorizeUser, authorizeProductBelongsToRestaurant, productController.getProductDetails)
    // PATCH /api/restaurants/:id/products/:pid
    .patch(authenticate, authorizeOwner, authorizeRestaurantOwner, authorizeProductBelongsToRestaurant, productController.update)
    // DELETE /api/restaurants/:id/products/:pid
    .delete(authenticate, authorizeOwner, authorizeRestaurantOwner, authorizeProductBelongsToRestaurant, productController.remove);

export default router;

