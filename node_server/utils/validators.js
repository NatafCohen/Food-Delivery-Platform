// validates the owner registration request body
export const validateOwnerRegistration = (body) => {
    // mandatory Fields Check
    const requiredFields = {
        username: "username required.",
        password: "password required.",
        confirmPassword: "confirm password required.",
        restaurantName: "restaurant name required.",
        restaurantAddress: "restaurant address required.",
        openingHours: "opening Hours required."
    };

    for (const [field, errorMessage] of Object.entries(requiredFields)) {
        if (!body[field]) {
            return errorMessage;
        }
    }
    // categories Validation (Must be a non-empty array)
    if (!body.categories || !Array.isArray(body.categories) || body.categories.length === 0) {
        return "At least one category is required.";
    }
    // location Validation (Must have valid lat and lng)
    if (!body.location || typeof body.location.lat === 'undefined' || typeof body.location.lng === 'undefined') {
        return "restaurant location (latitude and longitude) is required.";
    }

    const lat = parseFloat(body.location.lat);
    const lng = parseFloat(body.location.lng);

    if (isNaN(lat) || lat < -90 || lat > 90) {
        return "Latitude (lat) must be a valid number between -90 and 90.";
    }
    if (isNaN(lng) || lng < -180 || lng > 180) {
        return "Longitude (lng) must be a valid number between -180 and 180.";
    }
    // password ecurity checks
    if (body.password !== body.confirmPassword) {
        return "Passwords do not match.";
    }
    // must be at least 8 chars, including at least one english letter and one number
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(body.password)) {
        return "Password must be at least 8 characters long and contain both english letters and numbers.";
    }

    return null;
};