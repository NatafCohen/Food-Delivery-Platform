import express from 'express';
import * as orderController from '../controllers/orderController.js';
import { authenticate, authorizeUser } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply authentication middleware to all order routes.
router.use(authenticate, authorizeUser);

router.route('/')
    // POST /api/orders
    .post(orderController.createOrder)
    // GET /api/orders
    .get(orderController.getUserOrders);

router.route('/:id')
    // GET /api/orders/:id 
    .get(orderController.getById)
    // PATCH /api/orders/:id
    .patch(orderController.update)
    // DELETE /api/orders/:id
    .delete(orderController.remove);

    
export default router;

