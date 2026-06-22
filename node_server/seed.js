const API_BASE = process.env.API_URL || 'http://localhost:3000/api';

const masterOwnerPayload = {
    username: "master_admin",
    password: "Password123!",
    confirmPassword: "Password123!",
    restaurantName: "Zuzubra",
    restaurantAddress: "Kfar Saba",
    location: { lat: 32.1715, lng: 34.9070 },
    openingHours: { open: "12:00", close: "23:00" },
    categories: ["Asian"],
    restaurantImage: "/images/defaultRestaurant.png"
};

const additionalRestaurants = [
    {
        name: "Giraffe", 
        address: "Herzliya", 
        location: { lat: 32.1624, lng: 34.8446 },
        openingHours: { open: "11:30", close: "23:30" },
        categories: ["Asian"], 
        image: "/images/defaultRestaurant.png" 
    },
    {
        name: "Nono",
        address: "Hod HaSharon",
        location: { lat: 32.1540, lng: 34.8900 },
        openingHours: { open: "12:00", close: "22:30" },
        categories: ["Italian"],
        image: "/images/defaultRestaurant.png"
    }
];

const productsByRestaurant = {
    "Zuzubra": [
        { name: "Pad Krapow", description: "Spicy Thai dish with chili oil.", price: 68, category: "Mains" },
        { name: "Super B", description: "Rich Asian noodle soup.", price: 72, category: "Mains" }
    ],
    "Giraffe": [
        { name: "The Spicy Dish", description: "Signature spicy noodles.", price: 65, category: "Mains" },
        { name: "Chaza Steamed Rice", description: "Classic steamed rice.", price: 18, category: "Starters" }
    ],
    "Nono": [
        { name: "Margherita Pizza", description: "Fresh tomato sauce & mozzarella.", price: 54, category: "Mains" },
        { name: "Truffle Pasta", description: "Creamy truffle sauce.", price: 78, category: "Mains" },
        { name: "Tiramisu", description: "Classic Italian dessert.", price: 42, category: "Desserts" }
    ]
};

const seedData = async () => {
    try {
        const registerRes = await fetch(`${API_BASE}/owners`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(masterOwnerPayload)
        });

        if (!registerRes.ok) { return; }

        const loginRes = await fetch(`${API_BASE}/owner-tokens`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: masterOwnerPayload.username, password: "Password123!" })
        });
        const loginData = await loginRes.json();
        const token = loginData.token;
        
        const createdRestaurantIds = {};

        const ownerDetailsRes = await fetch(`${API_BASE}/owners/${loginData.id}`, {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const ownerData = await ownerDetailsRes.json();
        createdRestaurantIds["Zuzubra"] = ownerData.restaurants[0];

        for (const restData of additionalRestaurants) {
            const restRes = await fetch(`${API_BASE}/restaurants`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify(restData)
            });

            if (restRes.ok) {
                const locationHeader = restRes.headers.get('Location');
                const newRestId = locationHeader.split('/').pop();
                
                createdRestaurantIds[restData.name] = newRestId;
            }
            await new Promise(r => setTimeout(r, 500)); 
        }

        for (const [restName, restId] of Object.entries(createdRestaurantIds)) {
            if (!restId) continue;
            
            const products = productsByRestaurant[restName] || [];
            for (const product of products) {
                const prodRes = await fetch(`${API_BASE}/restaurants/${restId}/products`, {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}` 
                    },
                    body: JSON.stringify(product)
                });

                await new Promise(r => setTimeout(r, 300)); 
            }
        }

    } catch (error) {
        console.error("Seeding failed:", error.message);
    }
};
setTimeout(seedData, 5000);
setInterval(() => {}, 1000 * 60 * 60);
