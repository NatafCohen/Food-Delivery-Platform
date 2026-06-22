import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Menu from '../components/Menu';
import Cart from '../components/Cart';
import { useCart } from '../hooks/useCart';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch'; 
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../hooks/useFavorites';
import RestaurantStatusBadge from '../components/RestaurantStatusBadge';

// the main page for a specific restaurant
export default function RestaurantDetails() {
    // grab the restaurant ID from the URL
    const { id } = useParams();
    const { user } = useAuth();
    // hold the restaurant's info
    const [restaurant, setRestaurant] = useState(null);
    const [error, setError] = useState(false);
    // get our cart and favorite logic
    const { cart, addToCart, removeFromCart, updateItemNote, clearCart } = useCart(id);
    const { favorites, toggleFavorite } = useFavorites();
    const isFavorite = favorites.includes(id);

    // get the restaurant details from the server as soon as the page loads
    useEffect(() => {
        const fetchRestaurantDetails = async () => {
            try {
                const response = await AuthenticatedFetch(`/api/restaurants/${id}`);
                if (!response.ok) throw new Error();

                const data = await response.json();
                setRestaurant(data);

            } catch (err) {
                setError(true);
            }
        };

        fetchRestaurantDetails();
    }, [id]);

    // a helper function to draw the category tags
    const renderCategories = () => {
        if (!restaurant?.categories || restaurant.categories.length === 0) {
            return null;
        }

        return (
            <div className="d-flex flex-wrap gap-2">
                {restaurant.categories.map((cat, idx) => (
                    <span
                        key={idx}
                        className="badge text-white rounded-pill px-3 py-1.5"
                        style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.2)',
                            backdropFilter: 'blur(5px)',
                            fontSize: '0.85rem'
                        }}
                    >
                        {cat}
                    </span>
                ))}
            </div>
        );
    };

    // helper to show what time they close
    const renderOpenInfo = () => {
        return (
            <>
                <span>•</span>
                <span className="fw-semibold">
                    Closes at {restaurant.openingHours?.close || '22:00'}
                </span>
            </>
        );
    };

    // helper to draw the clickable star icon
    const renderFavoriteButton = () => {
        // if the user isn't logged in, it's hidden
        if (!user) return null;

        return (
            <button 
                className="btn btn-link p-0 border-0 ms-3 d-flex align-items-center"
                onClick={toggleFavorite}
                style={{ color: 'inherit' }}
                title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
                <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="28" 
                    height="28" 
                    viewBox="0 0 24 24" 
                    // fill it with yellow if it's a favorite, otherwise leave it empty
                    fill={isFavorite ? "#FFC107" : "none"} 
                    stroke={isFavorite ? "#FFC107" : "#a0a0a0"} 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
            </button>
        );
    };

    if (error) return <div>Sorry, couldn't load details.</div>;
    if (!restaurant) return <div>Loading...</div>;

    return (
        <div>
            <Link to="/" className="text-decoration-none wolt-btn wolt-btn-secondary mb-4 d-inline-block">
                &larr; Back
            </Link>

            <div className="position-relative mb-4 overflow-hidden rounded-4 shadow-sm" style={{ height: '280px' }}>
                <img 
                    src={restaurant.image || '/images/defaultRestaurant.png'} 
                    alt={restaurant.name} 
                    className="w-100 h-100" 
                    style={{ objectFit: 'cover' }} 
                />
                {/* dark gradient overlay at the bottom of the image so the white text pops out */}
                <div 
                    className="position-absolute bottom-0 start-0 w-100 p-4 text-white d-flex flex-column justify-content-end" 
                    style={{ 
                        top: '0',
                        background: 'linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0) 100%)' 
                    }}
                >
                    <h1 className="mb-2 text-white fw-bold">{restaurant.name}</h1>
                    {renderCategories()}
                </div>
            </div>
            {/* info bar */}
            <div className="restaurant-info mb-4 py-2 d-flex justify-content-between align-items-start">
                <div className="d-flex flex-wrap align-items-center gap-3 text-muted" style={{ fontSize: '1.05rem' }}>
                    <span>📍 {restaurant.address}</span>
                    <span>•</span>
                    {/* shows "Open", "Closed", or "Closing Soon" */}
                    <RestaurantStatusBadge 
                        isOpen={restaurant.isOpen} 
                        closingSoon={restaurant.closingSoon} 
                        extraClasses="px-2 py-1 fs-6" 
                    />

                    {renderOpenInfo()}
                </div>

                {renderFavoriteButton()}
            </div>
            
            <hr className="mb-4"/>
            {/* the main layout grid */}
            <div className="row g-5">
                {/* if the cart has items, the menu takes up 8 columns (leaving 4 for the cart). 
                    and if it's empty, the menu stretches all the way across */}
                <div className={cart.length > 0 ? "col-lg-8" : "col-lg-12"}>
                    <Menu restaurantId={id} addToCart={addToCart} isOpen={restaurant.isOpen} />
                </div>
                {/* only render the sticky cart on the side if there is actually products in it */}
                {cart.length > 0 && (
                    <div className="col-lg-4">
                        <Cart 
                            cart={cart} 
                            removeFromCart={removeFromCart} 
                            addToCart={addToCart} 
                            updateItemNote={updateItemNote} 
                            restaurantId={id} 
                            clearCart={clearCart} 
                        />
                    </div>
                )}
            </div>
        </div>
    );
}