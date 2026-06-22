import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { API_URL } from '../apiConfig';
import ImageUpload from '../components/ImageUpload';
import { validatePassword, validateLatitude, validateLongitude } from '../utils/validators';
import PasswordInput from '../components/PasswordInput';

// predefined categories for owners to choose from
export const CATEGORIES = [
    { value: 'Italian', label: 'Italian 🍝' },
    { value: 'Asian', label: 'Asian 🥢' },
    { value: 'Burgers', label: 'Burgers 🍔' },
    { value: 'Cafe', label: 'Cafe & Bakery ☕' },
    { value: 'Desserts', label: 'Desserts 🍰' },
    { value: 'Vegan', label: 'Vegan 🌱' },
    { value: 'Meat', label: 'Meat & Steakhouse 🥩' }
];

// initial state for the registration form
const INITIAL_FORM_DATA = {
    username: '',
    password: '',
    confirmPassword: '',
    restaurantName: '',
    restaurantAddress: '',
    location: { lat: '', lng: '' },
    openingHours: { open: '09:00', close: '22:00' },
    categories: [],
    restaurantImage: ''
};

function OwnerRegisterForm() {
    const navigate = useNavigate();
    // tracking which step of the 2-step registration we are currently on
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState(INITIAL_FORM_DATA);
    const [errors, setErrors] = useState({});

    // validation logic for input fields
    const validateField = (name, value, currentFormData = formData) => {
        let error = '';
        if (name === 'username' && !value.trim()) error = 'Username is required.';
        if (name === 'password') error = validatePassword(value);
        if (name === 'lat') error = validateLatitude(value);
        if (name === 'lng') error = validateLongitude(value);

        if (name === 'confirmPassword' && value !== currentFormData.password) {
            error = 'Passwords do not match.';
        }

        if (name === 'password' && currentFormData.confirmPassword && value !== currentFormData.confirmPassword) {
            setErrors(prev => ({ ...prev, confirmPassword: 'Passwords do not match.' }));
        }

        if (name === 'restaurantName' && !value.trim()) error = 'Restaurant Name is required.';
        if (name === 'restaurantAddress' && !value.trim()) error = 'Restaurant Address is required.';

        setErrors(prev => ({ ...prev, [name]: error }));
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const updated = { ...prev, [name]: value };
            validateField(name, value, updated);
            return updated;
        });
    };

    const handleLocationChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const updated = {
                ...prev,
                location: { ...prev.location, [name]: value }
            };
            validateField(name, value, updated);
            return updated;
        });
    };

    const handleOpeningHoursChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const updated = {
                ...prev,
                openingHours: { ...prev.openingHours, [name]: value }
            };
            validateField(name, value, updated);
            return updated;
        });
    };

    // toggle category selection
    const handleCategoryChange = (categoryValue) => {
        setFormData(prev => {
            const categories = prev.categories.includes(categoryValue)
                ? prev.categories.filter(c => c !== categoryValue)
                : [...prev.categories, categoryValue];

            const error = categories.length === 0 ? 'At least one category is required.' : '';
            setErrors(prevErrors => ({ ...prevErrors, categories: error }));

            return { ...prev, categories };
        });
    };

    // validation for step 1 (Account Details)
    const validateStep1 = () => {
        const step1Errors = {};

        if (!formData.username.trim()) {
            step1Errors.username = 'Username is required.';
        }

        const passErr = validatePassword(formData.password);
        if (passErr) {
            step1Errors.password = passErr;
        }

        if (formData.password !== formData.confirmPassword) {
            step1Errors.confirmPassword = 'Passwords do not match.';
        }

        setErrors(step1Errors);
        return Object.keys(step1Errors).length === 0;
    };

    // validation for step 2 (Business Details)
    const validateStep2 = () => {
        const step2Errors = {};

        if (!formData.restaurantName.trim()) step2Errors.restaurantName = 'Restaurant Name is required.';
        if (!formData.restaurantAddress.trim()) step2Errors.restaurantAddress = 'Restaurant Address is required.';

        const latErr = validateLatitude(formData.location.lat);
        if (latErr) step2Errors.lat = latErr;

        const lngErr = validateLongitude(formData.location.lng);
        if (lngErr) step2Errors.lng = lngErr;

        if (formData.categories.length === 0) {
            step2Errors.categories = 'Please select at least one category.';
        }

        setErrors(step2Errors);
        return Object.keys(step2Errors).length === 0;
    };

    const handleNextStep = (e) => {
        e.preventDefault();
        if (validateStep1()) {
            setErrors({});
            setStep(2);
        }
    };

    // final submission to server
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateStep2()) return;

        try {
            const response = await fetch(`${API_URL.trim()}/api/owners`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: formData.username,
                    password: formData.password,
                    confirmPassword: formData.confirmPassword,
                    restaurantName: formData.restaurantName,
                    restaurantAddress: formData.restaurantAddress,
                    location: {
                        lat: parseFloat(formData.location.lat),
                        lng: parseFloat(formData.location.lng)
                    },
                    openingHours: formData.openingHours,
                    categories: formData.categories,
                    restaurantImage: formData.restaurantImage || '/images/defaultRestaurant.png'
                }),
            });

            if (response.ok) {
                navigate('/login');
            } else {
                const errorData = await response.json().catch(() => ({}));
                const isUsernameTaken = errorData.error?.message === 'Username already exists.';

                if (isUsernameTaken) {
                    setErrors(prev => ({
                        ...prev,
                        username: 'This username is already taken. Please choose another one.'
                    }));
                } else {
                    alert('Registration failed. Please try again.');
                }
            }
        } catch (error) {
            console.error('Error sending data to server:', error);
            alert('Could not connect to the server.');
        }
    };

    // UI rendering helpers
    const renderTopSwitchButtons = () => (
        <div className="d-flex justify-content-center mb-4 gap-3">
            <button
                type="button"
                className="wolt-btn wolt-btn-secondary"
                onClick={() => navigate('/register')}
            >
                User
            </button>
            <button
                type="button"
                className="wolt-btn wolt-btn-primary"
            >
                Owner
            </button>
        </div>
    );

    const renderLoginLink = () => (
        <div className="text-center mb-4 pb-3 border-bottom">
            <span className="small text-muted">Already have an account?</span>{' '}
            <Link
                to="/login"
                className="fw-bold text-decoration-none fs-6"
                style={{ color: 'var(--brand-color)' }}
            >
                Log in here
            </Link>
        </div>
    );

    const renderProgress = () => (
        <div
            className="progress mb-4 rounded-pill"
            style={{ height: '20px', backgroundColor: 'var(--btn-secondary-bg)' }}
        >
            <div
                className="progress-bar fw-bold"
                style={{
                    width: step === 1 ? '50%' : '100%',
                    backgroundColor: 'var(--brand-color)',
                    transition: 'width 0.3s'
                }}
            >
                Step {step} of 2
            </div>
        </div>
    );

    // step 1: login credentials
    const renderStep1 = () => (
        <form onSubmit={handleNextStep}>
            <h3 className="mb-4">Owner Account Details</h3>

            <div className="mb-3">
                <label className="form-label fw-bold">Username</label>
                <input
                    name="username"
                    className={`wolt-input w-100 ${errors.username ? 'is-invalid' : ''}`}
                    placeholder="UserName"
                    value={formData.username}
                    onChange={handleInputChange}
                />
                <div className="invalid-feedback">{errors.username}</div>
            </div>

            <div className="mb-3">
                <label className="form-label fw-bold">Password</label>
                <PasswordInput
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    error={errors.password}
                />
            </div>

            <div className="mb-3">
                <label className="form-label fw-bold">Confirm Password</label>
                <PasswordInput
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    error={errors.confirmPassword}
                />
            </div>

            <button type="submit" className="wolt-btn wolt-btn-primary w-100 mt-3">
                Next: Restaurant Setup
            </button>
        </form>
    );

    // step 2: restaurant details
    const renderStep2 = () => (
        <form onSubmit={handleSubmit}>
            <h3 className="mb-4">Setup Your Business</h3>
            {/* info notice about products */}
            <div
                className="alert alert-info border-0 shadow-sm mb-4"
                role="alert"
                style={{ borderRadius: '12px', backgroundColor: '#e3f2fd', color: '#0d47a1' }}
            >
                <div className="fw-bold mb-1">💡 Important Note:</div>
                <div className="small">
                    You can easily add and manage your products from your home dashboard after completing the registration.
                    <br />
                    <strong className="text-danger">Please note:</strong> Restaurants with no menu items/products will not be visible to customers on the app.
                </div>
            </div>

            {errors.username && (
                <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
                    <div>
                        This username is already taken.
                        Please click the <strong>Back</strong> button to choose a different one.
                    </div>
                </div>
            )}

            <div className="custom-app-card mb-4 p-3">
                <div
                    className="card-header fw-bold text-white border-0"
                    style={{
                        backgroundColor: 'var(--brand-color)',
                        borderTopLeftRadius: '16px',
                        borderTopRightRadius: '16px'
                    }}
                >
                    Restaurant Details
                </div>
                {/* restaurant data fields */}
                <div className="card-body">
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Restaurant Name</label>
                        <input
                            name="restaurantName"
                            className={`wolt-input w-100 ${errors.restaurantName ? 'is-invalid' : ''}`}
                            value={formData.restaurantName}
                            onChange={handleInputChange}
                        />
                        <div className="invalid-feedback">{errors.restaurantName}</div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-semibold">Address</label>
                        <input
                            name="restaurantAddress"
                            className={`wolt-input w-100 ${errors.restaurantAddress ? 'is-invalid' : ''}`}
                            value={formData.restaurantAddress}
                            onChange={handleInputChange}
                        />
                        <div className="invalid-feedback">{errors.restaurantAddress}</div>
                    </div>

                    <div className="row mb-3">
                        <div className="col-6">
                            <label className="form-label fw-semibold">Latitude</label>
                            <input
                                type="number"
                                step="any"
                                name="lat"
                                className={`wolt-input w-100 ${errors.lat ? 'is-invalid' : ''}`}
                                value={formData.location.lat}
                                onChange={handleLocationChange}
                            />
                            <div className="invalid-feedback">{errors.lat}</div>
                        </div>

                        <div className="col-6">
                            <label className="form-label fw-semibold">Longitude</label>
                            <input
                                type="number"
                                step="any"
                                name="lng"
                                className={`wolt-input w-100 ${errors.lng ? 'is-invalid' : ''}`}
                                value={formData.location.lng}
                                onChange={handleLocationChange}
                            />
                            <div className="invalid-feedback">{errors.lng}</div>
                        </div>
                    </div>

                    <div className="row mb-3">
                        <div className="col-6">
                            <label className="form-label fw-semibold">Opening Time</label>
                            <input
                                type="time"
                                name="open"
                                className="wolt-input w-100"
                                value={formData.openingHours.open}
                                onChange={handleOpeningHoursChange}
                            />
                        </div>

                        <div className="col-6">
                            <label className="form-label fw-semibold">Closing Time</label>
                            <input
                                type="time"
                                name="close"
                                className="wolt-input w-100"
                                value={formData.openingHours.close}
                                onChange={handleOpeningHoursChange}
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-semibold">Restaurant Category</label>
                        <div className="mb-4">
                            <div className="row g-2">
                                {/* category selection grid */}
                                {CATEGORIES.map(cat => (
                                    <div key={cat.value} className="col-6">
                                        <div
                                            className="p-2 border rounded text-center cursor-pointer"
                                            onClick={() => handleCategoryChange(cat.value)}
                                            style={{
                                                cursor: 'pointer',
                                                transition: '0.2s',
                                                backgroundColor: formData.categories.includes(cat.value)
                                                    ? 'var(--brand-color)'
                                                    : 'var(--btn-secondary-bg)',
                                                color: formData.categories.includes(cat.value)
                                                    ? '#fff'
                                                    : 'var(--text-color)',
                                                border: `1px solid ${formData.categories.includes(cat.value)
                                                    ? 'var(--brand-color)'
                                                    : 'var(--navbar-border)'}`
                                            }}
                                        >
                                            {cat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {errors.categories && (
                                <div className="text-danger small mt-1">{errors.categories}</div>
                            )}
                        </div>
                    </div>
                </div>

                <ImageUpload
                    label="Restaurant Logo/Image"
                    image={formData.restaurantImage}
                    onImageChange={(img) => setFormData(prev => ({ ...prev, restaurantImage: img }))}
                    onImageRemove={() => setFormData(prev => ({ ...prev, restaurantImage: '' }))}
                    previewStyle={{
                        width: '100%',
                        maxHeight: '150px',
                        objectFit: 'cover',
                        borderRadius: '8px'
                    }}
                />
            </div>

            <div className="d-flex gap-2">
                <button
                    type="button"
                    className="wolt-btn wolt-btn-secondary"
                    onClick={() => setStep(1)}
                >
                    Back
                </button>
                <button type="submit" className="wolt-btn wolt-btn-primary flex-grow-1">
                    Complete Registration
                </button>
            </div>
        </form>
    );

    return (
        <>
            {renderTopSwitchButtons()}

            <div className="container mt-4" style={{ maxWidth: '500px' }}>
                {renderLoginLink()}
                {renderProgress()}
                {step === 1 && renderStep1()}
                {step === 2 && renderStep2()}
            </div>
        </>
    );
}

export default OwnerRegisterForm;