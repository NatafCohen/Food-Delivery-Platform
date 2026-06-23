import mongoose from 'mongoose';

const ownerSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    password: { type: String, required: true },
    restaurants: [{ type: String, default: [] }]
}, { timestamps: true });

export const Owner = mongoose.model('Owner', ownerSchema);