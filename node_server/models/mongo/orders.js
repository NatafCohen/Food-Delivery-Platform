import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    userId: { type: String, required: true },         
    restaurantId: { type: String, required: true },   
    products: { 
    type: [String], 
    required: true 
    },
    status: { type: String, default: 'pending' }
}, { timestamps: true });

export const Order = mongoose.model('Order', orderSchema);