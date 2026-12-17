// Fills the database with demo data through the public API:
// one owner account that runs all demo restaurants, a demo customer,
// 21 restaurants and their menus, each with a photo.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { restaurants } from './seed/restaurants.js';

const API_BASE = process.env.API_URL || 'http://localhost:3000/api';
const IMAGES_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'seed', 'images');
const DEMO_PASSWORD = 'Password123!';

// Images are sent as data URIs, the same format the apps use for uploaded photos
const imageData = (fileName) => {
    const file = path.join(IMAGES_DIR, fileName);
    if (!fs.existsSync(file)) return undefined;
    return `data:image/jpeg;base64,${fs.readFileSync(file).toString('base64')}`;
};

const post = (route, body, token) => fetch(`${API_BASE}${route}`, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
    },
    body: JSON.stringify(body)
});

// wait until the API answers, instead of guessing how long startup takes
const waitForApi = async (attempts = 30) => {
    for (let i = 0; i < attempts; i++) {
        try {
            await fetch(`${API_BASE}/restaurants`);
            return;
        } catch {
            await new Promise(r => setTimeout(r, 2000));
        }
    }
    throw new Error(`API at ${API_BASE} did not respond`);
};

const seedData = async () => {
    await waitForApi();

    // the owner registers together with the first restaurant
    const [first, ...others] = restaurants;
    const ownerRes = await post('/owners', {
        username: 'demo_owner',
        password: DEMO_PASSWORD,
        confirmPassword: DEMO_PASSWORD,
        restaurantName: first.name,
        restaurantAddress: first.address,
        location: first.location,
        openingHours: first.openingHours,
        categories: first.categories,
        restaurantImage: imageData(first.image)
    });
    if (!ownerRes.ok) {
        const { error } = await ownerRes.json().catch(() => ({}));
        console.log(`Skipping seed: ${error?.message || ownerRes.status}`);
        return;
    }

    const loginRes = await post('/owner-tokens', { username: 'demo_owner', password: DEMO_PASSWORD });
    const { token, id: ownerId } = await loginRes.json();

    const ownerDetails = await fetch(`${API_BASE}/owners/${ownerId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json());

    const restaurantIds = new Map([[first.name, ownerDetails.restaurants[0]]]);

    for (const restaurant of others) {
        const { menu, image, ...details } = restaurant;
        const res = await post('/restaurants', { ...details, image: imageData(image) }, token);
        if (!res.ok) {
            console.error(`Could not create ${restaurant.name}: ${res.status}`);
            continue;
        }
        restaurantIds.set(restaurant.name, res.headers.get('Location').split('/').pop());
    }

    let productCount = 0;
    for (const restaurant of restaurants) {
        const restaurantId = restaurantIds.get(restaurant.name);
        if (!restaurantId) continue;

        for (const { image, ...product } of restaurant.menu) {
            const res = await post(`/restaurants/${restaurantId}/products`, { ...product, image: imageData(image) }, token);
            if (res.ok) productCount++;
            else console.error(`Could not add ${product.name} to ${restaurant.name}: ${res.status}`);
        }
    }

    await post('/users', {
        username: 'demo_customer',
        password: DEMO_PASSWORD,
        confirmPassword: DEMO_PASSWORD,
        displayName: 'Demo Customer',
        phone: '0501234567',
        address: 'Dizengoff St 50, Tel Aviv',
        location: { lat: 32.0775, lng: 34.7742 },
        image: '/images/defaultUser.png'
    });

    console.log(`Seeded ${restaurantIds.size} restaurants and ${productCount} dishes.`);
};

seedData().catch(error => console.error('Seeding failed:', error.message));
