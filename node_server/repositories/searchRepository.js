let storage = null;

export const initSearchRepository = (storageInstance) => {
    storage = storageInstance;
};

export const searchAll = async (query) => {
    // If no query was provided, return empty results.
    if (!query) return [];
    
    const lowerQuery = query.toLowerCase();
    
    // Search by restaurant name
    const matchedRestaurants = storage.data.restaurants.filter(restaurant => 
        restaurant.name && restaurant.name.toLowerCase().includes(lowerQuery)
    );
    
    // Search by product name or description
    const matchedProducts = storage.data.products.filter(product => {
        const nameMatch = product.name && product.name.toLowerCase().includes(lowerQuery);
        const descMatch = product.description && product.description.toLowerCase().includes(lowerQuery);
        return nameMatch || descMatch;
    });
    
    // Combine both result types into one list
    return [...matchedRestaurants, ...matchedProducts];
};