import { validateLatitude, validateLongitude } from '../utils/validators';

// default structure for a new restaurant
export const DEFAULT_NEW_RESTAURANT = {
    name: '',
    address: '',
    lat: '',
    lng: '',
    open: '09:00',
    close: '22:00',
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
export const buildRestaurantBody = (restaurant) => ({
    name: restaurant.name,
    address: restaurant.address,
    location: { lat: parseFloat(restaurant.lat), lng: parseFloat(restaurant.lng) },
    openingHours: { open: restaurant.open, close: restaurant.close },
    categories: restaurant.categories,
    image: restaurant.image || '/images/defaultRestaurant.png'
});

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