import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';

// calculate how much money the user owes us
const calculateTotal = (cart) =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

// build the list of product ID's in the order
const buildProductsList = (cart) => {
    const products = [];
    cart.forEach((item) => {
        for (let i = 0; i < item.quantity; i++) {
            products.push(item.id);
        }
    });
    return products;
};

// figure out which address to show by default on checkout
const getInitialAddressId = (user) => {
    const activeAddress = user?.addresses?.find((addr) => addr.isActive);
    return activeAddress?.id || user?.addresses?.[0]?.id || '';
};

// the plus and minus buttons for changing item amounts
function QuantityControls({ item, onDecrease, onIncrease, disabled }) {
    return (
        <div className="d-flex align-items-center border rounded-pill px-2 py-1 bg-white shadow-sm">
            <button
                onClick={onDecrease}
                className="btn btn-sm p-0 border-0 fs-5 d-flex align-items-center justify-content-center"
                style={{ width: '28px', height: '28px', color: '#ff4747', lineHeight: 1 }}
                disabled={disabled}
            >
                −
            </button>
            <span className="fw-bold mx-2" style={{ fontSize: '0.95rem', minWidth: '16px', textAlign: 'center' }}>
                {item.quantity}
            </span>
            <button
                onClick={onIncrease}
                className="btn btn-sm p-0 border-0 fs-5 d-flex align-items-center justify-content-center"
                style={{ width: '28px', height: '28px', color: 'var(--brand-color)', lineHeight: 1 }}
                disabled={disabled}
            >
                +
            </button>
        </div>
    );
}

// a single line in the cart showing the food, the price, and the plus/minus buttons
function CartItemRow({ item, index, removeFromCart, addToCart, updateItemNote, isSubmitting, showNoteInput = false }) {
    return (
        <li
            key={`${item.id}-${index}`}
            className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom border-light"
        >
            <div>
                <span className="fw-semibold">{item.name}</span>
                {showNoteInput && item.note && (
                    <div className="small text-muted" style={{ fontStyle: 'italic' }}>
                        "{item.note}"
                    </div>
                )}
            </div>

            <div className="d-flex align-items-center gap-3">
                <span className="fw-bold">₪{item.price * item.quantity}</span>

                <QuantityControls
                    item={item}
                    disabled={isSubmitting}
                    onDecrease={() => removeFromCart(item.id, item.note || '')}
                    onIncrease={() => addToCart(item, item.note || '')}
                />
            </div>
        </li>
    );
}

// simple dropdown to let them pick where we are sending the food
function AddressSelector({ user, selectedAddressId, setSelectedAddressId, isSubmitting }) {
    return user?.addresses && user.addresses.length > 0 ? (
        <select
            value={selectedAddressId}
            onChange={(e) => setSelectedAddressId(e.target.value)}
            className="wolt-input w-100"
            disabled={isSubmitting}
        >
            {user.addresses.map((addr) => (
                <option key={addr.id} value={addr.id}>
                    {addr.label === 'Work' ? '💼' : addr.label === 'Home' ? '🏠' : '📍'} {addr.label}: {addr.address}
                </option>
            ))}
        </select>
    ) : (
        <div className="text-danger small">No addresses found. Please add an address in your profile.</div>
    );
}

// the popup window that double checks everything before they actually pay
function CartSummaryModal({
    cart,
    total,
    user,
    selectedAddressId,
    setSelectedAddressId,
    removeFromCart,
    addToCart,
    updateItemNote,
    isSubmitting,
    errorMsg,
    onCancel,
    onConfirm
}) 
{
    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1060 }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 p-4 rounded-4 shadow">
                    <div className="modal-header border-0 pb-0">
                        <h4 className="fw-bold">Order Summary</h4>
                        <button
                            type="button"
                            className="btn-close"
                            onClick={onCancel}
                            disabled={isSubmitting}
                        ></button>
                    </div>

                    <div className="modal-body">
                        <p className="text-muted mb-4">
                            Please review your items and delivery details before placing the order.
                        </p>

                        <div className="mb-4">
                            <label className="form-label fw-semibold text-muted small mb-1.5">Delivery Address</label>
                            <AddressSelector
                                user={user}
                                selectedAddressId={selectedAddressId}
                                setSelectedAddressId={setSelectedAddressId}
                                isSubmitting={isSubmitting}
                            />
                        </div>

                        <ul className="list-unstyled mb-4 p-3 rounded-3" style={{ backgroundColor: 'var(--btn-secondary-bg)' }}>
                            {cart.map((item, index) => (
                                <li key={`${item.id}-${index}`} className="mb-3 pb-3 border-bottom border-light">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <div>
                                            <span className="fw-semibold">{item.name}</span>
                                        </div>

                                        <div className="d-flex align-items-center gap-3">
                                            <span className="fw-semibold">₪{item.price * item.quantity}</span>

                                            <QuantityControls
                                                item={item}
                                                disabled={isSubmitting}
                                                onDecrease={() => removeFromCart(item.id, item.note || '')}
                                                onIncrease={() => addToCart(item, item.note || '')}
                                            />
                                        </div>
                                    </div>
                                    {/* let them type any commet or request*/}
                                    {updateItemNote && (
                                        <input
                                            type="text"
                                            className="wolt-input w-100 mt-1"
                                            placeholder="Add a note (e.g. no onions)..."
                                            value={item.note || ''}
                                            onChange={(e) => updateItemNote(item.id, item.note || '', e.target.value)}
                                            disabled={isSubmitting}
                                            style={{ fontSize: '0.85rem', padding: '6px 12px' }}
                                        />
                                    )}
                                </li>
                            ))}
                        </ul>

                        <div className="d-flex justify-content-between fw-bold fs-5">
                            <span>Total to pay:</span>
                            <span>₪{total}</span>
                        </div>

                        {errorMsg && <div className="alert alert-danger mt-3 py-2">{errorMsg}</div>}
                    </div>

                    <div className="modal-footer border-0 pt-0 d-flex gap-2">
                        <button
                            type="button"
                            className="wolt-btn wolt-btn-secondary flex-grow-1"
                            onClick={onCancel}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            className="wolt-btn wolt-btn-primary flex-grow-1"
                            onClick={onConfirm}
                            disabled={isSubmitting || !selectedAddressId}
                        >
                            {isSubmitting ? 'Processing...' : 'Confirm & Pay'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// The main boss component that puts the whole cart together
export default function Cart({
    cart,
    removeFromCart,
    addToCart,
    updateItemNote,
    restaurantId,
    clearCart
}) {
    const total = calculateTotal(cart);
    const navigate = useNavigate();
    const { user } = useAuth();
    // keeping track of what's happening (loading state, errors, showing modals)
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [selectedAddressId, setSelectedAddressId] = useState('');

    const handlePreCheckout = () => {
        // send them to the login screen if they aren't signed in
        if (!user) {
            navigate('/login');
            return;
        }

        setSelectedAddressId(getInitialAddressId(user));
        setShowConfirmModal(true);
    };

    // function that sends the order to the backend
    const handleCheckout = async () => {
        setIsSubmitting(true);
        setErrorMsg('');

        const products = buildProductsList(cart);
        const currentDateTime = new Date().toISOString();

        try {
            const response = await AuthenticatedFetch('/api/orders', {
                method: 'POST',
                body: JSON.stringify({
                    restaurantId,
                    products,
                    addressId: selectedAddressId,
                    createdAt: currentDateTime
                })
            });

            if (response.status === 403 || response.status === 400) {
                throw new Error('This restaurant is currently closed.');
            }

            if (!response.ok) {
                throw new Error('Failed to place order');
            }
            // wipe the cart clean, close the modal, and show the success screen
            clearCart();
            setShowConfirmModal(false);
            navigate('/order-success');
        } catch (err) {
            console.error('Checkout error:', err);
            setErrorMsg('Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <div className="custom-app-card p-4 border-0" style={{ position: 'sticky', top: '100px' }}>
                <h3 className="mb-4">Your Order</h3>

                <ul className="list-unstyled mb-4">
                    {cart.map((item, index) => (
                        <CartItemRow
                            key={`${item.id}-${index}`}
                            item={item}
                            index={index}
                            removeFromCart={removeFromCart}
                            addToCart={addToCart}
                            updateItemNote={updateItemNote}
                            isSubmitting={isSubmitting}
                            showNoteInput={true}
                        />
                    ))}
                </ul>

                <hr />

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <span className="fw-bold fs-5">Total:</span>
                    <span className="fw-bold fs-5">₪{total}</span>
                </div>

                {errorMsg && !showConfirmModal && <div className="alert alert-danger py-2">{errorMsg}</div>}

                <button
                    onClick={handlePreCheckout}
                    disabled={isSubmitting || cart.length === 0}
                    className="wolt-btn wolt-btn-primary w-100"
                >
                    Go to checkout
                </button>
            </div>
            {/* show the modal on top of everything if the user clicked checkout */}
            {showConfirmModal && (
                <CartSummaryModal
                    cart={cart}
                    total={total}
                    user={user}
                    selectedAddressId={selectedAddressId}
                    setSelectedAddressId={setSelectedAddressId}
                    removeFromCart={removeFromCart}
                    addToCart={addToCart}
                    updateItemNote={updateItemNote}
                    isSubmitting={isSubmitting}
                    errorMsg={errorMsg}
                    onCancel={() => setShowConfirmModal(false)}
                    onConfirm={handleCheckout}
                />
            )}
        </>
    );
}