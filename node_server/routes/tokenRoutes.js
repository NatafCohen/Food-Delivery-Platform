import express from 'express';
import * as userController  from '../controllers/userController.js';

const router = express.Router();

router.route('/')
    // POST /api/tokens
    .post(userController.loginUser);

export default router;

