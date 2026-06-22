import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { API_URL } from '../apiConfig';
import ImageUpload from '../components/ImageUpload';
import { validatePassword, validateLatitude, validateLongitude, validatePhone } from '../utils/validators';
import PasswordInput from '../components/PasswordInput';

// registration form for regular users
function RegisterForm() {
    const navigate = useNavigate();
    // initial form state
    const [formData, setFormData] = useState({
        username: '',
        displayName: '',
        phone: '',
        address: '',
        password: '',
        confirmPassword: '',
        image: '',
        location: { lat: '', lng: '' }
    });

    const [errors, setErrors] = useState({});
    // logic to check if a specific field is valid
    const getFieldValidationError = (name, value) => {
        if (['username', 'displayName', 'address'].includes(name) && !value.trim()) {
            return `${name === 'displayName' ? 'Display Name' : name.charAt(0).toUpperCase() + name.slice(1)} is required.`;
        }

        switch (name) {
            case 'phone':
                return validatePhone(value);
            case 'password':
                return validatePassword(value);
            case 'lat':
                return validateLatitude(value);
            case 'lng':
                return validateLongitude(value);
            case 'confirmPassword':
                if (!value) return 'Please confirm your password.';
                return value !== formData.password ? 'Passwords do not match.' : '';
            default:
                return '';
        }
    };

    const validateField = (name, value) => {
        const errorMsg = getFieldValidationError(name, value);
        setErrors(prev => ({ ...prev, [name]: errorMsg }));
    };

    // validates the entire form before sending it to the server
    const validateForm = () => {
        const submitErrors = {};
        const fieldsToValidate = {
            username: formData.username,
            displayName: formData.displayName,
            address: formData.address,
            phone: formData.phone,
            password: formData.password,
            confirmPassword: formData.confirmPassword,
            lat: formData.location.lat,
            lng: formData.location.lng
        };

        Object.entries(fieldsToValidate).forEach(([name, value]) => {
            const error = getFieldValidationError(name, value);
            if (error) submitErrors[name] = error;
        });

        setErrors(submitErrors);
        return Object.keys(submitErrors).length === 0;
    };

    const updateLocationField = (name, value) => {
        setFormData(prev => ({
            ...prev,
            location: { ...prev.location, [name]: value }
        }));
        validateField(name, value);
    };

    const handleLocationChange = (e) => {
        const { name, value } = e.target;
        updateLocationField(name, value);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({ ...prev, [name]: value }));
        validateField(name, value);
        // real time check for password match
        if (name === 'password' && formData.confirmPassword) {
            setErrors(prev => ({
                ...prev,
                confirmPassword: value !== formData.confirmPassword ? 'Passwords do not match.' : ''
            }));
        }
    };

    // final form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        try {
            const registrationBody = {
                ...formData,
                image: formData.image || '/images/defaultUser.png'
            };

            const response = await fetch(`${API_URL.trim()}/api/users`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(registrationBody),
            });

            if (response.ok) {
                navigate('/login');
            } else {
                const errorData = await response.json().catch(() => ({}));
                if (errorData.error?.message === 'Username already exists.') {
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

    // UI Helpers for clean JSX
    const renderModeSwitch = () => (
        <div className="d-flex justify-content-center mb-4 gap-3">
            <button type="button" className="wolt-btn wolt-btn-primary">
                User
            </button>
            <button
                type="button"
                className="wolt-btn wolt-btn-secondary"
                onClick={() => navigate('/register-owner')}
            >
                Owner
            </button>
        </div>
    );

    const renderLoginLink = () => (
        <div className="text-center mb-4 pb-3 border-bottom">
            <span className="small text-muted">Already have an account?</span>{' '}
            <Link to="/login" className="fw-bold text-decoration-none fs-6" style={{ color: 'var(--brand-color)' }}>
                Log in here
            </Link>
        </div>
    );

    const renderTextField = (label, name, placeholder = '') => (
        <div className="mb-3">
            <label className="form-label fw-bold">{label}</label>
            <input
                name={name}
                className={`wolt-input w-100 ${errors[name] ? 'is-invalid' : ''}`}
                placeholder={placeholder}
                value={formData[name]}
                onChange={handleInputChange}
            />
            <div className="invalid-feedback">{errors[name]}</div>
        </div>
    );

    const renderLocationField = (label, name) => (
        <div className="col-6">
            <label className="form-label fw-bold">{label}</label>
            <input
                type="number"
                step="any"
                name={name}
                className={`wolt-input w-100 ${errors[name] ? 'is-invalid' : ''}`}
                value={formData.location[name]}
                onChange={handleLocationChange}
            />
            {errors[name] && <div className="invalid-feedback d-block">{errors[name]}</div>}
        </div>
    );

    const renderPasswordField = (label, name, placeholder = '') => (
        <div className="mb-3">
            <label className="form-label fw-bold">{label}</label>
            <PasswordInput
                name={name}
                placeholder={placeholder}
                value={formData[name]}
                onChange={handleInputChange}
                error={errors[name]}
            />
        </div>
    );

    return (
        <>
            {renderModeSwitch()}

            {renderLoginLink()}

            <form onSubmit={handleSubmit}>
                {renderTextField('Username', 'username', 'UserName')}
                {renderTextField('Display Name', 'displayName', 'Full Name')}
                {renderTextField('Phone Number', 'phone', '05X-XXXXXXX')}
                {renderTextField('Address', 'address')}

                <div className="row mb-3">
                    {renderLocationField('Latitude', 'lat')}
                    {renderLocationField('Longitude', 'lng')}
                </div>

                {renderPasswordField('Password', 'password')}
                {renderPasswordField('Confirm Password', 'confirmPassword', 'Re-enter your password')}

                <ImageUpload
                    label="Profile Image"
                    image={formData.image}
                    onImageChange={(img) => setFormData(prev => ({ ...prev, image: img }))}
                    onImageRemove={() => setFormData(prev => ({ ...prev, image: '' }))}
                    previewStyle={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '50%' }}
                />

                <button type="submit" className="wolt-btn wolt-btn-primary w-100 mt-3">
                    Register
                </button>
            </form>
        </>
    );
}

export default RegisterForm;