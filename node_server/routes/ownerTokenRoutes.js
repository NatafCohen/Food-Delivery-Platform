import express from 'express';
import * as ownerController  from '../controllers/ownerController.js';

const router = express.Router();

router.route('/')
    .post(ownerController.loginOwner);

export default router;

