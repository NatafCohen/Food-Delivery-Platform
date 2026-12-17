import 'dotenv/config'; 
import express from 'express';
import mongoose from 'mongoose'; 
import { MongoStorage } from './storage/MongoStorage.js'; 
import { ArrayStorage } from './storage/ArrayStorage.js';
import { initOrderRepository } from './repositories/orderRepository.js';
import { initProductRepository } from './repositories/productRepository.js';
import { initRestaurantRepository } from './repositories/restaurantRepository.js';
import { initUserRepository } from './repositories/userRepository.js';
import { initSearchRepository } from './repositories/searchRepository.js';
import { initOwnerRepository } from './repositories/ownerRepository.js';

import restaurantRoutes from './routes/restaurantRoutes.js';
import userRoutes from './routes/userRoutes.js';
import tokenRoutes from './routes/tokenRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import ownerRoutes from './routes/ownerRoutes.js';
import ownerTokenRoutes from './routes/ownerTokenRoutes.js';

import * as searchController from './controllers/searchController.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

// tokens are signed with JWT_SECRET, so refuse to start without one
if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET is not set. Run run-project.ps1, or copy .env.example to .env and set a value.');
    process.exit(1);
}

const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(express.static('public'));

app.set('etag', false);
// remove Date header from responses
app.use((req, res, next) => { res.removeHeader('Date'); next(); }); 

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.header('Access-Control-Expose-Headers', 'Location');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

app.get('/', (req, res) => {
    res.status(200).json({ message: "Running" });
});

// search endpoint (global search)
app.get('/api/search/:query', searchController.executeSearch);

// register main routes
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/users', userRoutes);
app.use('/api/owners', ownerRoutes);
app.use('/api/owner-tokens', ownerTokenRoutes);
app.use('/api/tokens', tokenRoutes);
app.use('/api/orders', orderRoutes);

// error handling middleware
app.use(notFoundHandler);
app.use(errorHandler);

// server ports configuration
const port = parseInt(process.env.PORT || 3000, 10);
const cppPort = parseInt(process.env.CPP_SERVER_PORT || 5000, 10);
const mongoUri = process.env.MONGO_URI || 'mongodb://mongo:27017/woltApp';

// validate Node.js port
if (isNaN(port) || port <= 0 || port > 65535) {
    console.error(`Error: Invalid Node.js port provided (${process.env.PORT}).`);
    process.exit(1);
}

// prevent port collision with C++ server
if (port === cppPort) {
    console.error(`Error: Node.js port and C++ port cannot be the same (${port}).`);
    process.exit(1);
}
mongoose.set('debug', false);
await mongoose.connect(mongoUri);
const storage = new MongoStorage();
// Initialize repositories with shared in-memory storage
initOrderRepository(storage);
initProductRepository(storage);
initRestaurantRepository(storage);
initUserRepository(storage);
initOwnerRepository(storage);
initSearchRepository(storage);

// start server
app.listen(port, '0.0.0.0', () => {
     console.log(`Node.js server running on http://localhost:${port}`); });   
     
     

