import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    address: { type: String, required: true },
    location: { 
    type: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true }
    },
    required: true 
    }, 
    owner: { type: String, required: true }, 
    openingHours: {
        type: {
            open: { type: String, default: '09:00' },
            close: { type: String, default: '22:00' }
        },
        required: true 
    },
    image: { type: String },
    categories: [{ type: String, required: true, default: [] }]
}, { timestamps: true });

export const Restaurant = mongoose.model('Restaurant', restaurantSchema);