// validates password: must have at least 8 chars, including at least one letter and one number
export const validatePassword = (password) => {
    if (!password) return "Password is required.";
    if (password.length < 8) return "Password must be at least 8 characters long.";
    if (!/^(?=.*[A-Za-z])(?=.*\d)/.test(password)) return "Password must contain both english letters and numbers.";
    return "";
};

// validates that latitude is a number between -90 and 90
export const validateLatitude = (lat) => {
    if (!lat || !lat.toString().trim()) return "Latitude is required.";
    const num = parseFloat(lat);
    if (isNaN(num) || num < -90 || num > 90) return "Latitude must be between -90 and 90.";
    return "";
};

// validates that longitude is a number between -180 and 180
export const validateLongitude = (lng) => {
    if (!lng || !lng.toString().trim()) return "Longitude is required.";
    const num = parseFloat(lng);
    if (isNaN(num) || num < -180 || num > 180) return "Longitude must be between -180 and 180.";
    return "";
};

// validates phone number: digits only, must be 9 or 10 characters long
export const validatePhone = (phone) => {
    if (!phone || !phone.trim()) return "Phone number is required.";
    if (/[^\d]/.test(phone)) return "Phone number must contain digits only.";
    if (phone.length < 9 || phone.length > 10) return "Phone number must be 9 or 10 characters long.";
    return "";
};

// validates owner registration data: username, password, restaurant name, address, location, and categories
export const validateOwnerRegistration = (data) => {
    if (!data.username || !data.password) return "Username and password are required.";
    if (!data.restaurantName || !data.restaurantAddress) return "Restaurant details are required.";
    if (!data.location || typeof data.location.lat === 'undefined' || typeof data.location.lng === 'undefined') {
        return "Valid location coordinates are required.";
    }
    if (!data.categories || data.categories.length === 0) return "At least one category is required.";
    return "";
};