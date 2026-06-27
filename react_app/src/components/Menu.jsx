import React, { useState, useEffect, useRef } from 'react';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES_ORDER, groupMenuByCategory } from './MenuModals';
import { ProductDetailsModal, AddToCartModal, LoginRequiredModal } from './MenuModals';

export default function Menu({ restaurantId, addToCart }) {
    // keeping track of the food items and whether we are still waiting for the server
    const [menu, setMenu] = useState([]);
    const [isLoadingMenu, setIsLoadingMenu] = useState(true);
    // states to control which popup (modal) is currently open
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [addingProduct, setAddingProduct] = useState(null);
    const [showLoginPrompt, setShowLoginPrompt] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();

    // a dictionary to hold references to the category titles on the screen
    const categoryRefs = useRef({});
    // grab the menu from the backend
    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const response = await AuthenticatedFetch(`/api/restaurants/${restaurantId}/products`);
                if (response.ok) {
                    setMenu(await response.json());
                }
            } catch (error) {
                console.error(error);
            } finally {
                setIsLoadingMenu(false);
            }
        };

        fetchMenu();
    }, [restaurantId]);

    const groupedMenu = groupMenuByCategory(menu);

    const handleAction = async (product, action) => {
        // if they aren't signed in, show the login warning.
        if (!user) {
            setShowLoginPrompt(true);
            return;
        }

        if (action === 'details'){
             try {
            const response = await AuthenticatedFetch(`/api/restaurants/${restaurantId}/products/${product.id}`);
            if (response.ok) {
                const detailedProduct = await response.json();
                setSelectedProduct(detailedProduct);
            }
        } catch (error) {
            console.error("Error fetching product:", error);
        }
    }
        if (action === 'add') setAddingProduct(product);
    };

    return (
        <div className="restaurant-menu">

            {isLoadingMenu ? (
                <p className="text-muted">Loading menu...</p>
            ) : menu.length === 0 ? (
                <p className="text-muted">No items on the menu yet...</p>
            ) : (
                <div style={{ position: 'relative' }}>
                    {/* sticky category bar that stays at the top of the screen when you scroll down */}
                    <div className="sticky-top" style={{ top: '100px', zIndex: 1020, backgroundColor: 'var(--page-surface)', padding: '10px 0' }}>
                        <div className="d-flex gap-2 overflow-auto py-2 px-1">
                            {CATEGORIES_ORDER.map(cat =>
                                groupedMenu[cat] ? (
                                    <button
                                        key={cat}
                                        // when clicked, scroll the page down to the specific category title
                                        onClick={() =>
                                            categoryRefs.current[cat]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                                        }
                                        className="wolt-btn wolt-btn-secondary"
                                        style={{ whiteSpace: 'nowrap' }}
                                    >
                                        {cat}
                                    </button>
                                ) : null
                            )}
                        </div>
                    </div>
                    {/* the list of food items, grouped by category */}
                    <div className="menu-items d-flex flex-column gap-4 mt-3">
                        {CATEGORIES_ORDER.map(cat =>
                            groupedMenu[cat] ? (
                                <div
                                    key={cat}
                                    // save this HTML element to our refs so the sticky buttons can find it
                                    ref={(el) => (categoryRefs.current[cat] = el)}
                                    style={{ scrollMarginTop: '200px' }}
                                >
                                    <h4 className="mb-3 text-primary">{cat}</h4>

                                    <div className="d-flex flex-column gap-3">
                                        {groupedMenu[cat].map(product => (
                                            // The individual product card
                                            <div
                                                key={product.id}
                                                className="custom-app-card card-hoverable p-3 d-flex justify-content-between align-items-center"
                                                onClick={() => handleAction(product, 'details')}
                                            >
                                                <div className="d-flex gap-3 align-items-center" style={{ flex: 1 }}>
                                                    <img
                                                        src={product.image || '/images/defaultProduct.png'}
                                                        className="rounded-3 shadow-sm"
                                                        alt= ' '
                                                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                                                    />
                                                    <div>
                                                        <h4 className="mb-1">{product.name}</h4>
                                                        <p className="text-muted mb-1 small">{product.description}</p>
                                                    </div>
                                                </div>

                                                <div className="d-flex align-items-center gap-4">
                                                    <div className="fs-5 fw-bold">₪{product.price}</div>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleAction(product, 'add');
                                                        }}
                                                        className="wolt-btn wolt-btn-secondary"
                                                    >
                                                        + Add to Cart
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                </div>
                            ) : null
                        )}
                    </div>
                </div>
            )}
            {/* shows the picture and full description of the product */}
            {selectedProduct && (
                <ProductDetailsModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    // if they click 'add' from inside the details modal, swap the popups
                    onAdd={() => {
                        setAddingProduct(selectedProduct);
                        setSelectedProduct(null);
                    }}
                />
            )}
            {/* asks for notes before throwing it in the cart */}
            {addingProduct && (
                <AddToCartModal
                    product={addingProduct}
                    onClose={() => setAddingProduct(null)}
                    onConfirm={(note) => {
                        addToCart(addingProduct, note);
                        setAddingProduct(null);
                    }}
                />
            )}
            {/* tells the user they need to log in to buy things */}
            {showLoginPrompt && (
                <LoginRequiredModal
                    onClose={() => setShowLoginPrompt(false)}
                    onLogin={() => navigate('/login', { state: { from: location } })}
                />
            )}
        </div>
    );
}