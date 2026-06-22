import React, { useState, useEffect, useRef } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';
import { useAuth } from '../context/AuthContext';
import '../App.css';
import { CATEGORIES } from './ownerRegisterForm';
import { useFavorites } from '../hooks/useFavorites';
import RestaurantStatusBadge from '../components/RestaurantStatusBadge';

// Haversine formula: calculates the distance between two map coordinates
const getDistance = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return Infinity;
    const R = 6371; 
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2); 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    return R * c; 
};

// helper to get the right emoji on our category buttons
const getIconForCategory = (value) => {
    if (value === 'favorites') return '⭐';
    if (value === 'closest') return '📍';
    if (value === 'all') return '🍽️';
    const cat = CATEGORIES.find(c => c.value === value);
    return cat ? cat.label.split(' ').pop() : '🏷️';
};

// the SVG drawing for the favorite star (filled or empty)
const StarIcon = ({ filled }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill={filled ? "#FFC107" : "none"} 
        stroke={filled ? "#FFC107" : "#a0a0a0"} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
);

// clickable card representing a single restaurant in the list
const RestaurantCard = ({ rest, user, isFavorite, toggleFavorite }) => (
    <Link to={`/restaurant/${rest.id}`} className="text-decoration-none position-relative d-block">
        <div className="custom-app-card card-hoverable h-100 transition-hover overflow-hidden">
            
            <img 
                src={rest.image || '/images/defaultRestaurant.png'} 
                className="card-img-top" 
                alt={rest.name} 
                style={{ height: '160px', objectFit: 'cover' }} 
            />
            <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start mb-1">
                    <h5 className="mb-0 text-truncate pe-2">{rest.name}</h5>
                    {/* only show the favorite star if user is logged in */}
                    {user && (
                        <button 
                            className="btn btn-link p-0 border-0"
                            onClick={(e) => toggleFavorite(e, rest.id)}
                            style={{ color: 'inherit', zIndex: 10, position: 'relative' }}
                        >
                            <StarIcon filled={isFavorite} />
                        </button>
                    )}
                </div>

                <p className="small mb-3 mt-1" style={{ color: 'var(--text-color)', opacity: 0.8 }}>📍 {rest.address}</p>
                <div className="mb-3 d-flex flex-wrap gap-1">
                {rest.categories?.map((catValue, idx) => (
                    <span key={idx} className="badge bg-light text-dark rounded-pill shadow-sm" style={{ fontSize: '0.75rem' }}>
                        {getIconForCategory(catValue)}
                    </span>
                ))}
                </div>
                <div className="mt-auto">
                    <RestaurantStatusBadge isOpen={rest.isOpen} closingSoon={rest.closingSoon} />
                </div>
            </div>
        </div>
    </Link>
);

// popup toast that shows up if they click a category that has zero restaurants
const NoRestaurantsAlert = ({ message }) => {
    if (!message) return null;
    return (
        <div className="d-flex justify-content-center mb-4">
            <div className="alert text-center py-2 px-3 rounded-pill shadow-sm" 
                 style={{ backgroundColor: 'var(--brand-color)', color: 'white', fontSize: '0.85rem', width: 'fit-content' }}>
                {message}
            </div>
        </div>
    );
};

// horizontal scrolling row of round category buttons at the top of the page
const CategoryNavButtons = ({ sections, onCategoryClick }) => (
    <div className="d-flex overflow-auto pb-4 mb-4" style={{ gap: '20px', cursor: 'pointer', overflow: 'visible' }}>
        {sections.map(sec => (
            <div key={sec.id} className="category-btn d-flex flex-column align-items-center" onClick={() => onCategoryClick(sec.id)} style={{ minWidth: '70px', overflow: 'visible' }}>
                <div className="custom-app-card rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '55px', height: '55px', fontSize: '1.2rem', transition: 'transform 0.2s' }}>
                    {sec.id === 'open' ? '🕒' : getIconForCategory(sec.id)}
                </div>
                <small className="fw-bold mt-2" style={{ color: 'var(--text-color)', fontSize: '0.75rem' }}>{sec.title}</small>
            </div>
        ))}
    </div>
);

// single horizontal slider row for a specific category
const CategorySectionRow = ({ section, restaurants, searchQuery, setRef, user, favorites, toggleFavorite }) => {
    let filtered = restaurants.filter(r => 
        // filter out restaurants that don't match this category or don't match what the user typed in the search bar
        section.filter(r) && 
        r.name.toLowerCase().includes(searchQuery.toLowerCase())
    ); 
    // if this section needs special sorting (like "Closest to me"), do it here
    if (section.sort) {
        filtered = filtered.sort(section.sort);
    }
    // if there's nothing to show in this row, just hide the whole row completely
    if (filtered.length === 0) return null;

    return (
        <div ref={setRef} className="category-section mb-5 animate__animated animate__fadeIn">
            <h4 className="mb-4 pb-2 border-bottom" style={{ color: 'var(--text-color)' }}>
                {section.title}
            </h4>
            {/* the horizontal scrolling container for the cards */}
            <div className="d-flex overflow-auto pb-3" style={{ gap: '20px' }}>
                {filtered.map(rest => (
                    <div key={rest.id} style={{ minWidth: '300px' }}>
                        <RestaurantCard 
                            rest={rest} 
                            user={user} 
                            isFavorite={favorites.includes(rest.id)} 
                            toggleFavorite={toggleFavorite} 
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};


export default function RestaurantList() {
    const [isLoading, setIsLoading] = useState(true);
    const { user } = useAuth();
    const [restaurants, setRestaurants] = useState([]);
    const [noRestaurantsMessage, setNoRestaurantsMessage] = useState(null);
    // grab what they typed in the top navbar search box
    const outletContext = useOutletContext();
    const searchQuery = outletContext?.searchQuery || '';
    // keep references to the category rows so we can scroll down to them when a button is clicked
    const categoryRefs = useRef({});
    const activeAddress = user?.addresses?.find(addr => addr.isActive === true);
    const { favorites, toggleFavorite } = useFavorites();

    // backup their favorites to local storage
    useEffect(() => {
        if (user) {
            localStorage.setItem(`favorites_${user.id}`, JSON.stringify(favorites));
        }
    }, [favorites, user]);

    // load all the restaurants from the server
    useEffect(() => {
        const fetchRestaurants = async () => {
            setIsLoading(true);
            try {
                let url = '/api/restaurants';
                if (activeAddress?.location) {
                    const { lat, lng } = activeAddress.location;
                    url = `/api/restaurants?lat=${lat}&lng=${lng}`;
                }
                
                const response = await AuthenticatedFetch(url);
                if (response.ok) {
                    const allRestaurants = await response.json();
                    const filtered = []; 
                    // check every restaurant to see if they have products and if not, don't show them
                    for (const rest of allRestaurants) {
                        const prodResponse = await AuthenticatedFetch(`/api/restaurants/${rest.id}/products`);
                        
                        if (prodResponse.ok) {
                            const products = await prodResponse.json();
                            if (products.length > 0) {
                                filtered.push(rest);
                            }
                        }
                    }
                    setRestaurants(filtered);
                }
            } catch (error) {
                console.error("Error fetching restaurants:", error);
            } finally {
            setIsLoading(false); 
        }
        };
        fetchRestaurants();
        
    }, [user, activeAddress]);

    // build the  list of category rows we want to show on the screen
    const sections = [
        // only show the 'Favorites' row if they are logged in and have favorites
        ...(user && favorites.length > 0 ? [{ 
            id: 'favorites', 
            title: 'My Favorites ⭐', 
            filter: (r) => favorites.includes(r.id) 
        }] : []),
        // show 'All' if they are just a guest browsing around
        ...(!user ? [{ 
            id: 'all', 
            title: 'All', 
            filter: () => true
        }] : []),
        
        ...(user && activeAddress?.location ? [{ 
            id: 'closest', 
            title: 'Closest to me', 
            filter: (r) => r.location?.lat && r.location?.lng,
            sort: (a, b) => {
                const distA = getDistance(activeAddress.location.lat, activeAddress.location.lng, a.location?.lat, a.location?.lng);
                const distB = getDistance(activeAddress.location.lat, activeAddress.location.lng, b.location?.lat, b.location?.lng);
                return distA - distB;
            }
        }] : []),
        
        { id: 'open', title: 'Open Now', filter: (r) => r.isOpen },
        // generate rows for every single food category
        ...CATEGORIES.map(cat => ({ 
            id: cat.value,
            title: cat.label.split(' ')[0], 
            filter: (r) => r.categories && r.categories.includes(cat.value) 
        }))
    ];

    // when someone clicks a category button
    const handleCategoryClick = (id) => {
        setNoRestaurantsMessage(null);
        
        const section = sections.find(s => s.id === id);
        const filtered = restaurants.filter(r => section.filter(r) && r.name.toLowerCase().includes(searchQuery.toLowerCase()));
        // if the category is totally empty right now, show a warning toast that disappears after 1.5 seconds
        if (filtered.length === 0) {
            setNoRestaurantsMessage(`No restaurants available in this category.`);
            setTimeout(() => setNoRestaurantsMessage(null), 1500);
        // otherwise, scroll the screen down to that specific row
        } else if (categoryRefs.current[id]) {
            categoryRefs.current[id].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="py-4">
            <NoRestaurantsAlert message={noRestaurantsMessage} />
            {isLoading ? (
            <div className="text-center mt-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        ): (!restaurants || restaurants.length === 0) ? (
                <div className="text-center mt-5">
                    <h3>No available restaurants yet...</h3>
                    <p>We are working on it, Come Back Soon!</p>
                </div>
            ) : (
            <>
                {/* the horizontal scrolling bubbles at the top */}
                <CategoryNavButtons 
                    sections={sections} 
                    onCategoryClick={handleCategoryClick} 
                />
                {/* render all the horizontal slider rows */}
                {sections.map(section => (
                    <CategorySectionRow 
                        key={section.id}
                        section={section}
                        restaurants={restaurants}
                        searchQuery={searchQuery}
                        // attach the ref so we know exactly where this row lives on the screen
                        setRef={(el) => categoryRefs.current[section.id] = el}
                        user={user}
                        favorites={favorites}
                        toggleFavorite={toggleFavorite}
                    />
                ))}
                </>
            )}
        </div>
    );
}