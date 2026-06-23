import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    addresses: [{ type: String, required: true, default: [] }],
    displayName: { type: String, required: true },
    image: { type: String },
    password: { type: String, required: true }
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);