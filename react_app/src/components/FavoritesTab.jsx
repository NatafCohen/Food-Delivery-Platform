import React from 'react';
import { Link } from 'react-router-dom';

export default function FavoritesTab({ favorites, allRestaurants }) {
    return (
        <div>
            <h4 className="mb-4">Favorite Restaurants ⭐</h4>
            {/* if the user hasn't favorited anything, show a message accordingly */}
            {favorites.length === 0 ? (
                <p className="text-muted">You haven't added any favorite restaurants yet. Go explore and star some! ⭐</p>
            ) : (
                <div className="d-flex flex-column gap-3">
                    {/* get only the restaurnts marked as favorite */}
                    {allRestaurants.filter(r => favorites.includes(r.id)).map(rest => (
                        /* wrap the whole restaurant card in a link so clicking it takes you straight to it's menu page */
                        <Link key={rest.id} to={`/restaurant/${rest.id}`} className="text-decoration-none text-reset">
                            <div className="custom-app-card p-3 d-flex align-items-center gap-3 card-hoverable transition-hover border-0 shadow-sm">
                                <img src={rest.image || '/images/defaultRestaurant.png'} alt={rest.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '12px' }} />
                                <div className="flex-grow-1">
                                    <h5 className="mb-1 fw-bold">{rest.name}</h5>
                                    <p className="mb-0 text-muted small">📍 {rest.address}</p>
                                </div>
                                <div className="ms-auto pe-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#FFC107" stroke="#FFC107" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}