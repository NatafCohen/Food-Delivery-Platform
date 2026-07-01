import { validateLatitude, validateLongitude } from './validators';

// default structure for a new restaurant
export const DEFAULT_NEW_RESTAURANT = {
    name: '',
    address: '',
    lat: '',
    lng: '',
    openHour: 9,
    openMin: 0,
    closeHour: 22,
    closeMin: 0,
    categories: [],
    products: [],
    image: ''
};

// default structure for a single new product
export const DEFAULT_TEMP_PRODUCT = {
    name: '',
    price: '',
    description: '',
    category: 'Starters',
    image: ''
};

// lists used to populate dropdowns or buttons throughout the app
export const CATEGORY_OPTIONS = ['Italian', 'Asian', 'Burgers', 'Cafe', 'Desserts', 'Vegan', 'Meat'];
export const PRODUCT_CATEGORIES = ['Starters', 'Mains', 'Desserts', 'Drinks'];

// formats the restaurant object to match what your backend API expects
export const buildRestaurantBody = (restaurant) => {
    const formattedOpen = `${String(restaurant.openHour || 0).padStart(2, '0')}:${String(restaurant.openMin || 0).padStart(2, '0')}`;
    const formattedClose = `${String(restaurant.closeHour || 0).padStart(2, '0')}:${String(restaurant.closeMin || 0).padStart(2, '0')}`;

    return {
        name: restaurant.name,
        address: restaurant.address,
        location: { lat: parseFloat(restaurant.lat), lng: parseFloat(restaurant.lng) },
        openingHours: { open: formattedOpen, close: formattedClose },
        categories: restaurant.categories,
        image: restaurant.image || '/images/defaultRestaurant.png'
    };
};

// check to see if the restaurant creation form has any missing or invalid data
export const isFormInvalid = (restaurant, locationErrors) =>
    locationErrors.lat ||
    locationErrors.lng ||
    !restaurant.lat ||
    !restaurant.lng ||
    !restaurant.name.trim() ||
    !restaurant.address.trim() ||
    restaurant.categories.length === 0;

// validator wrapper for latitude and longitude
export const getLocationError = (name, value) => {
    if (name === 'lat') return validateLatitude(value);
    if (name === 'lng') return validateLongitude(value);
    return '';
};

// toggle logic for the categories array (Add if absent, Remove if present)
export const toggleCategoryInList = (categories, catValue) =>
    categories.includes(catValue)
        ? categories.filter(c => c !== catValue)
        : [...categories, catValue];