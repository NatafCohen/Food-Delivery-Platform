import React, { useState } from 'react';

export default function OrderHistoryTab({ orders }) {
    // keep track of which order they want to look at closely.
    const [selectedOrder, setSelectedOrder] = useState(null);

    return (
        <div>
            {/* if they haven't picked a specific order to view yet, show them the whole list */}
            {!selectedOrder ? (
                <div className="animate__animated animate__fadeIn">
                    <h4 className="mb-4">Order History</h4>
                    {orders.length === 0 ? (
                        <p className="text-muted">You haven't ordered anything yet.</p>
                    ) : (
                        <div className="d-flex flex-column gap-3">
                            {/* loop through all their past orders and make a clickable card for each one */}
                            {orders.map((order, idx) => (
                                <div 
                                    key={order.id || idx} 
                                    className="custom-app-card p-4 d-flex justify-content-between align-items-center card-hoverable transition-hover"
                                    // when they click this card, save the order into our state so the screen switches to the detail view
                                    onClick={() => setSelectedOrder(order)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <div>
                                        <h5 className="fw-bold mb-1 text-primary">{order.fetchedRestaurantName}</h5>
                                        <span className="badge bg-success-subtle text-success small mt-1">Delivered</span>
                                    </div>
                                    <div className="text-end">
                                        <div className="fw-bold fs-5 text-dark">₪{order.calculatedTotal || 0}</div>
                                        <small className="text-muted small">Click to view details &rarr;</small>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div className="animate__animated animate__fadeIn">
                    {/* the back button resets the state to null, which takes them back to the main list */}
                    <button className="wolt-btn wolt-btn-secondary mb-4" onClick={() => setSelectedOrder(null)}>
                        &larr; Back to History
                    </button>
                    
                    <div className="p-1">
                        <div className="d-flex justify-content-between align-items-start mb-4 pb-2 border-bottom">
                            <div>
                                <h4 className="fw-bold mb-1 text-primary">{selectedOrder.fetchedRestaurantName}</h4>
                            </div>
                            <span className="badge bg-success text-white px-3 py-1.5 rounded-pill fs-6">Delivered</span>
                        </div>
                        {/* the list of products they ordered from this place */}
                        <div className="mb-4">
                            <h6 className="text-muted small fw-bold text-uppercase mb-2.5">Items Ordered</h6>
                            <ul className="list-unstyled mb-0 p-3 rounded-3" style={{ backgroundColor: 'var(--btn-secondary-bg)' }}>
                                {selectedOrder.enrichedProducts?.map((product, pIdx) => (
                                    <li key={pIdx} className="d-flex justify-content-between align-items-center py-1.5 border-bottom border-light last-border-0">
                                        <div>
                                            <span className="fw-semibold">
                                                <span className="text-primary me-2">{product.quantity}x</span>
                                                {product.name}
                                            </span>
                                            {product.note && (
                                                <div className="small text-muted italic ms-2" style={{ fontStyle: 'italic' }}>
                                                    "{product.note}"
                                                </div>
                                            )}
                                        </div>
                                        {/* calculate the total cost for this specific row */}
                                        <span className="fw-bold text-secondary">₪{product.price * product.quantity}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {/* show where the product was delivered to */}
                        {selectedOrder.address && (
                            <div className="mb-4">
                                <h6 className="text-muted small fw-bold text-uppercase mb-1.5">Delivery Destination</h6>
                                <p className="mb-0 text-dark fw-semibold" style={{ fontSize: '0.95rem' }}>
                                    📍 {typeof selectedOrder.address === 'object' ? selectedOrder.address.address : selectedOrder.address}
                                </p>
                            </div>
                        )}

                        <div className="d-flex justify-content-between align-items-center border-top pt-3 mt-4">
                            <span className="fw-bold fs-5">Total Paid Amount:</span>
                            <span className="fw-bold fs-4 text-primary">₪{selectedOrder.calculatedTotal || 0}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}