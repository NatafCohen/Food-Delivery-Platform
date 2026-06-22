import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';
import PersonalInfoTab from '../components/PersonalInfoTab';
import AddressesTab from '../components/AddressesTab';
import OrderHistoryTab from '../components/OrderHistoryTab';
import SecurityTab from '../components/SecurityTab';
import FavoritesTab from '../components/FavoritesTab';

// main user profile dashboard
export default function Profile() {
    const { user, setUser } = useAuth(); 
    const [userData, setUserData] = useState(null);
    const [orders, setOrders] = useState([]);
    const [allRestaurants, setAllRestaurants] = useState([]); 
    const [favorites, setFavorites] = useState([]); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('personal-info');

    // takes raw order data and merges it with restaurant/product details for display
    const enrichOrders = async (rawOrders, allRestsList) => {
        const menusCache = {};
        const enriched = await Promise.all(rawOrders.map(async (order) => {
            let total = 0;
            const populatedProducts = [];
            const productCounts = {};
            const productsArray = order.products || [];
            // map products to get counts: how many of each item was ordered
            productsArray.forEach(id => {
                const prodId = typeof id === 'object' ? (id.id || id._id) : id;
                if (prodId) productCounts[prodId] = (productCounts[prodId] || 0) + 1;
            });
            // find the restaurant name
            const restId = order.restaurantId || order.restaurant;
            let rName = 'Unknown Restaurant';
            if (allRestsList?.length > 0 && restId) {
                const found = allRestsList.find(r => String(r.id) === String(restId) || String(r._id) === String(restId));
                if (found) rName = found.name;
            }
            // fetch menu
            if (restId) {
                if (!menusCache[restId]) {
                    try {
                        const menuRes = await AuthenticatedFetch(`/api/restaurants/${restId}/products`);
                        if (menuRes.ok) menusCache[restId] = await menuRes.json();
                        else menusCache[restId] = [];
                    } catch (e) { menusCache[restId] = []; }
                }
                // calculate totals and populate product objects
                const menu = menusCache[restId];
                for (const [productId, quantity] of Object.entries(productCounts)) {
                    const productData = menu.find(p => String(p.id) === String(productId) || String(p._id) === String(productId));
                    if (productData) {
                        populatedProducts.push({ ...productData, quantity });
                        total += (productData.price * quantity);
                    } else {
                        populatedProducts.push({ name: `Item ID: ${String(productId).slice(0,4)}...`, price: 0, quantity });
                    }
                }
            }

            return { ...order, enrichedProducts: populatedProducts, calculatedTotal: total, fetchedRestaurantName: rName };
        }));
        // show newest orders first
        enriched.reverse();
        setOrders(enriched);
    };

    // fetch initial data for the user dashboard
    const fetchInitialData = useCallback(async () => {
        try {
            const userRes = await AuthenticatedFetch(`/api/users/${user.id}`);
            if (!userRes.ok) throw new Error("Failed to load profile data");
            const userDetails = await userRes.json();
            
            setUserData(userDetails);
            setUser(prevUser => ({ ...prevUser, addresses: userDetails.addresses || [] }));

            let allRests = [];
            const restsRes = await AuthenticatedFetch('/api/restaurants');
            if (restsRes.ok) {
                allRests = await restsRes.json();
                setAllRestaurants(allRests);
            }

            const ordersRes = await AuthenticatedFetch('/api/orders');
            if (ordersRes.ok) {
                const rawOrders = await ordersRes.json();
                await enrichOrders(rawOrders, allRests);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [setUser, user?.id]);

    useEffect(() => {
        if (user?.id) fetchInitialData();
    }, [user?.id, fetchInitialData]);

    useEffect(() => {
        if (user) {
            const saved = localStorage.getItem(`favorites_${user.id}`);
            if (saved) setFavorites(JSON.parse(saved));
        }
    }, [user, activeTab]);

    if (loading) return <div className="text-center mt-5" style={{ color: 'var(--text-color)' }}>Loading your Wolt Dashboard...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;

return (
        <div className="container py-5">
            <div className="row g-4">                
                {/* sidebar navigation */}
                <div className="col-md-3">
                    <div className="custom-app-card p-3 shadow-sm h-100">
                        <div className="text-center mb-4 mt-2">
                            <img 
                                src={userData?.image || '/images/defaultUserPicture.png'} 
                                alt="Profile" 
                                className="rounded-circle shadow-sm mb-3" 
                                style={{ width: '80px', height: '80px', objectFit: 'cover', border: '3px solid var(--brand-color)' }} 
                            />
                            <h5 className="mb-0">{userData?.displayName}</h5>
                            <p className="text-muted small">@{userData?.name}</p>
                        </div>
                        
                        <div className="d-flex flex-column gap-2 nav nav-pills">
                            <button className={`wolt-btn text-start ${activeTab === 'personal-info' ? 'wolt-btn-primary active' : 'wolt-btn-secondary'}`} onClick={() => setActiveTab('personal-info')}>👤 Personal Info</button>
                            <button className={`wolt-btn text-start ${activeTab === 'addresses' ? 'wolt-btn-primary active' : 'wolt-btn-secondary'}`} onClick={() => setActiveTab('addresses')}>📍 My Addresses</button>
                            <button className={`wolt-btn text-start ${activeTab === 'order-history' ? 'wolt-btn-primary active' : 'wolt-btn-secondary'}`} onClick={() => setActiveTab('order-history')}>📜 Order History ({orders.length})</button>
                            <button className={`wolt-btn text-start ${activeTab === 'security' ? 'wolt-btn-primary active' : 'wolt-btn-secondary'}`} onClick={() => setActiveTab('security')}>🔒 Security</button>
                            <button className={`wolt-btn text-start ${activeTab === 'favorites' ? 'wolt-btn-primary active' : 'wolt-btn-secondary'}`} onClick={() => setActiveTab('favorites')}>⭐ Favorites</button>
                        </div>
                    </div>
                </div>
                {/* main content area: renders the active tab content */}
                <div className="col-md-9">
                    <div className="custom-app-card p-4 shadow-sm" style={{ minHeight: '450px' }}>
                        {activeTab === 'personal-info' && <PersonalInfoTab userData={userData} onRefresh={fetchInitialData} />}
                        {activeTab === 'addresses' && <AddressesTab userData={userData} onRefresh={fetchInitialData} />}
                        {activeTab === 'order-history' && <OrderHistoryTab orders={orders} />}
                        {activeTab === 'security' && <SecurityTab />}
                        {activeTab === 'favorites' && <FavoritesTab favorites={favorites} allRestaurants={allRestaurants} />}
                    </div>
                </div>

            </div>
        </div>
    );

}