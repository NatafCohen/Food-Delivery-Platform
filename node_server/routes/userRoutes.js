import express from 'express';
import * as userController  from '../controllers/userController.js';
import { authenticate, authorizeUser } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    // POST /api/users
    .post(userController.registerUser)
    .put(authenticate, userController.updateProfile);

router.route('/:id')
    // GET /api/users/:id (requires authentication)
    .get(authenticate, authorizeUser, userController.getById);

router.route('/:id/password')
    // PATCH /api/users/:id/password (requires authentication)
    .patch(authenticate, authorizeUser, userController.changePassword);

router.route('/:id/addresses')
    // POST /api/users/:id/addresses (requires authentication)
    .post(authenticate, authorizeUser, userController.addAddress);

router.route('/:id/addresses/:addressId')
    // POST /api/users/:id/addresses/:addressId (requires authentication)
    .delete(authenticate, authorizeUser, userController.removeAddress);

router.route('/:id/addresses/:addressId/active')
    // PATCH /api/users/:id/addresses/:addressId/active (requires authentication)
    .patch(authenticate, authorizeUser, userController.setActiveAddress);

router.route('/:id/addresses/:addressId/home')
    // PATCH /api/users/:id/addresses/:addressId/home (requires authentication)
    .patch(authenticate, authorizeUser, userController.setHomeAddress);
    
export default router;

