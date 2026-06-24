import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    addresses: [{
        id: { type: String, required: true },
        label: { type: String, default: "Home" },
        address: { type: String, required: true },
        location: {
            lat: { type: Number, required: true },
            lng: { type: Number, required: true }
        },
        isActive: { type: Boolean, default: true },
        isHome: { type: Boolean, default: true }
    }],
    displayName: { type: String, required: true },
    image: { type: String },
    password: { type: String, required: true }
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);