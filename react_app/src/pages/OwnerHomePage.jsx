import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../apiConfig';
import '../App.css';
import {
    DEFAULT_NEW_RESTAURANT,
    DEFAULT_TEMP_PRODUCT,
    buildRestaurantBody,
    isFormInvalid
} from '../utils/ownerHomeHelpers';
import OwnerHomePageForm from '../components/OwnerHomePageForm';
import RestaurantCard from '../components/RestaurantCard';

// main page for owners to view, delete, or add new restaurants
function OwnerHomePage() {
    const navigate = useNavigate();
    // UI state: list of restaurants, loading status, and potential errors
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    // Form state: managing the creation of a new restaurant
    const [showForm, setShowForm] = useState(false);
    const [newRestaurant, setNewRestaurant] = useState(DEFAULT_NEW_RESTAURANT);
    const [tempProduct, setTempProduct] = useState(DEFAULT_TEMP_PRODUCT);
    const [formError, setFormError] = useState('');
    const [locationErrors, setLocationErrors] = useState({});

    const token = sessionStorage.getItem('token');
    const ownerId = sessionStorage.getItem('userId');

    // fetch the list of restaurants owned by the current logged-in owner
    const fetchOwnerRestaurants = useCallback(async () => {
        try {
            setLoading(true);

            const response = await fetch(`${API_URL.trim()}/api/owners/${ownerId}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!response.ok) throw new Error('Failed to fetch dashboard data.');
            // get all restaurants and filter to only show this owner's
            const resRestaurants = await fetch(`${API_URL.trim()}/api/restaurants`);
            if (!resRestaurants.ok) throw new Error('Failed to fetch restaurants.');

            const allRestaurants = await resRestaurants.json();
            const ownerIdString = String(ownerId);
            const filtered = allRestaurants.filter(r => String(r.owner) === ownerIdString);

            setRestaurants(filtered);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [ownerId, token]);

    useEffect(() => {
        if (!token) {
            navigate('/login');
            return;
        }
        fetchOwnerRestaurants();
    }, [navigate, token, fetchOwnerRestaurants]);

    // delete restaurant
    const handleDeleteRestaurant = async (id) => {
        if (!window.confirm("Are you sure you want to delete this restaurant? This will also remove all its products.")) return;

        try {
            const response = await fetch(`${API_URL.trim()}/api/restaurants/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                fetchOwnerRestaurants();
            } else {
                alert("Failed to delete restaurant.");
            }
        } catch (err) {
            alert("Connection error.");
        }
    };

    // adding a restaurant and it's menu
    const handleAddRestaurant = async (e) => {
        e.preventDefault();
        setFormError('');
        // validation check
        if (isFormInvalid(newRestaurant, locationErrors)) {
            if (locationErrors.lat || locationErrors.lng || !newRestaurant.lat || !newRestaurant.lng) {
                setFormError('Please fix location errors before saving.');
            } else {
                setFormError('All fields, including at least one category, are required.');
            }
            return;
        }

        // warn if no products added: it won't show on the customer site
        if (newRestaurant.products.length === 0) {
            const proceedWithoutProducts = window.confirm(
                "Notice: Restaurants with no products will not be visible to customers on the website. Do you want to create it anyway?"
            );
            if (!proceedWithoutProducts) {
                return;
            }
        }

        try {
            // create the restaurant first
            const response = await fetch(`${API_URL.trim()}/api/restaurants`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(buildRestaurantBody(newRestaurant))
            });

            if (response.status !== 201) throw new Error('Failed to create restaurant.');
            // get the ID from the Location header
            const locationHeader = response.headers.get('Location');
            const restaurantId = locationHeader.split('/').pop();
            // if menu items exist, post them individually
            if (newRestaurant.products.length > 0) {
                for (const product of newRestaurant.products) {
                    await fetch(`${API_URL.trim()}/api/restaurants/${restaurantId}/products`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify(product)
                    });
                }
            }
            // reset the form and refresh dashboard
            setNewRestaurant(DEFAULT_NEW_RESTAURANT);
            setTempProduct(DEFAULT_TEMP_PRODUCT);
            setShowForm(false);
            fetchOwnerRestaurants();
        } catch (err) {
            setFormError(err.message || 'Connection error. Please try again.');
        }
    };

    const renderLoading = () => (
        <div className="text-center mt-5">
            <div className="spinner-border" style={{ color: 'var(--brand-color)' }}></div>
        </div>
    );

    // render header/controls
    const renderHeader = () => (
        <div
            className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom"
            style={{ borderColor: 'var(--navbar-border)' }}
        >
            <div>
                <h2>Management</h2>
                <p className="text-muted m-0">Welcome back! Manage your business here.</p>
            </div>
            <button
                className={`wolt-btn d-flex align-items-center gap-2 ${showForm ? 'wolt-btn-secondary' : 'wolt-btn-primary'}`}
                onClick={() => setShowForm(!showForm)}
            >
                {showForm ? 'Cancel' : 'Add New Restaurant'}
            </button>
        </div>
    );

    // render message when no restaurants exist
    const renderEmptyState = () => (
        <div className="text-center p-5 custom-app-card">
            <span style={{ fontSize: '3rem' }}>🏢</span>
            <h5 className="mt-3">No restaurants linked to your account yet.</h5>
            <p className="text-muted small">Click the "Add New Restaurant" button above to get started.</p>
        </div>
    );

    if (loading) return renderLoading();

    return (
        <div className="container py-4">
            {renderHeader()}

            {error && <div className="alert alert-danger">{error}</div>}
            {/* the registration form displays when showForm is true */}
            {showForm && (
                <OwnerHomePageForm
                    formError={formError}
                    restaurant={newRestaurant}
                    setRestaurant={setNewRestaurant}
                    tempProduct={tempProduct}
                    setTempProduct={setTempProduct}
                    locationErrors={locationErrors}
                    setLocationErrors={setLocationErrors}
                    onSubmit={handleAddRestaurant}
                />
            )}

            <h4 className="mb-4">Your Managed Restaurants ({restaurants.length})</h4>

            {restaurants.length === 0 ? (
                renderEmptyState()
            ) : (
                <div className="row g-4">
                    {restaurants.map((restaurant) => (
                        <RestaurantCard
                            key={restaurant.id}
                            restaurant={restaurant}
                            onDelete={handleDeleteRestaurant}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default OwnerHomePage;