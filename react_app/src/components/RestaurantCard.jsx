import React from 'react';
import { Link } from 'react-router-dom';

// a component to show a single restaurant in a grid
export default function RestaurantCard({ restaurant, onDelete }) {
    return (
        <div key={restaurant.id} className="col-md-6 col-lg-4">
            {/* wrap the entire card in a Link. So if you click anywhere on the card, it takes you to the manage page */}
            <Link to={`/restaurant/${restaurant.id}/manage`} className="text-decoration-none text-reset h-100 d-block">
                <div className="custom-app-card h-100 transition-hover overflow-hidden">
                    {/* the image at the top of the card. If they don't have one, we use a default picture */}
                    <img
                        src={restaurant.image || '/images/defaultRestaurant.png'}
                        className="card-img-top"
                        alt={restaurant.name}
                        style={{ height: '160px', objectFit: 'cover' }}
                    />
                    <div className="card-body d-flex flex-column p-4">
                        <h5 className="card-title mb-1">{restaurant.name}</h5>
                        <p className="card-text small mb-2" style={{ color: 'var(--text-color)', opacity: 0.8 }}>
                            📍 {restaurant.address}
                        </p>
                        {/* loop through the restaurant's categories and show them as little pill badges */}
                        {restaurant.categories && restaurant.categories.length > 0 && (
                            <div className="mb-3 d-flex flex-wrap gap-1">
                                {restaurant.categories.map((cat, idx) => (
                                    <span key={idx} className="badge bg-light text-dark rounded-pill">
                                        🏷️ {cat}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div className="mt-auto pt-2 text-end">
                            {/* a trash button to delete the restaurant */}
                            <button
                                className="wolt-btn wolt-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    onDelete(restaurant.id);
                                }}
                            >
                                🗑️ Delete
                            </button>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
}