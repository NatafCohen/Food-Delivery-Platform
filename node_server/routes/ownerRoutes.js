import express from 'express';
import * as ownerController from '../controllers/ownerController.js';
import { authenticate, authorizeOwner } from '../middleware/authMiddleware.js';

const router = express.Router();
router.route('/')
    // POST /api/owners
    .post(ownerController.registerOwner);

router.route('/:id')
    // GET /api/owners/:id (requires authentication)
    .get(authenticate, authorizeOwner, ownerController.getById);
    
export default router;