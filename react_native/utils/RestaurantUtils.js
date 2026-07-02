// Function to calculate the distance between two geographical points using the Haversine formula
export const getDistance = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return Infinity;
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

// Function to get the icon for a given category value
export const getIconForCategory = (value) => {
    if (value === 'favorites') return '⭐';
    if (value === 'closest') return '📍';
    if (value === 'all') return '🍽️';
    if (value === 'open') return '🕒';
    const cat = CATEGORIES.find(c => c.value === value);
    return cat ? cat.label.split(' ').pop() : '🏷️';
};

// List of restaurant categories with their corresponding labels and icons
export const CATEGORIES = [
    { value: 'Italian', label: 'Italian 🍝' },
    { value: 'Asian', label: 'Asian 🥢' },
    { value: 'Burgers', label: 'Burgers 🍔' },
    { value: 'Cafe', label: 'Cafe & Bakery ☕' },
    { value: 'Desserts', label: 'Desserts 🍰' },
    { value: 'Vegan', label: 'Vegan 🌱' },
    { value: 'Meat', label: 'Meat & Steakhouse 🥩' }
];
