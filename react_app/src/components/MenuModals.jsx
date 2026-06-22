import React, { useState } from 'react';

export const CATEGORIES_ORDER = ['Starters', 'Mains', 'Desserts', 'Drinks'];

// sorts list of produxts into category buckets
export const groupMenuByCategory = (menu = []) =>
    menu.reduce((acc, product) => {
        const cat = product.category || 'Other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(product);
        return acc;
    }, {});

export function ProductDetailsModal({ product, onClose, onAdd }) {
    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1100 }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 rounded-4 overflow-hidden">

                    <div style={{ height: '250px', position: 'relative' }}>
                        <img
                            src={product.image || '/images/defaultProduct.png'}
                            className="w-100 h-100"
                            alt=' '
                            style={{ objectFit: 'cover' }}
                        />
                        {/* a dark fade at the bottom of the image so the white text is easy to read */}
                        <div className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                            style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                            <h3>{product.name}</h3>
                            <span className="badge bg-light text-dark">{product.category}</span>
                        </div>
                        {/* 'X' button to close the popup */}
                        <button className="btn-close position-absolute top-0 end-0 m-3"
                            onClick={onClose} />
                    </div>
                    {/* the description of the product */}
                    <div className="p-4">
                        <p>{product.description}</p>
                    </div>

                    <div className="p-4 pt-0">
                        <button className="wolt-btn wolt-btn-primary w-100"
                            onClick={onAdd}>
                            Add to Cart ₪{product.price}
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
// popup that asks if you want to add a note or request
export function AddToCartModal({ product, onClose, onConfirm }) {
    const [note, setNote] = useState('');

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1150 }}>
            <div className="modal-dialog modal-sm modal-dialog-centered">
                <div className="modal-content p-4 rounded-4">

                    <h5>Add to Cart</h5>
                    <p className="text-muted small">Special requests for {product.name}</p>

                    <textarea
                        className="wolt-input w-100 mb-3"
                        rows="3"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                    />
                    {/* cancel and confirm buttons */}
                    <div className="d-flex gap-2">
                        <button className="wolt-btn wolt-btn-secondary flex-grow-1"
                            onClick={onClose}>
                            Cancel
                        </button>

                        <button className="wolt-btn wolt-btn-primary flex-grow-1"
                            onClick={() => onConfirm(note)}>
                            Confirm
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
// popup that stops guests from adding products to their cart until they log in
export function LoginRequiredModal({ onClose, onLogin }) {
    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content p-3">

                    <div className="modal-header">
                        <h5>Login Required</h5>
                        <button className="btn-close" onClick={onClose} />
                    </div>

                    <div className="modal-body">
                        <p>You need to log in first.</p>
                    </div>

                    <div className="modal-footer">
                        <button className="wolt-btn wolt-btn-secondary" onClick={onClose}>
                            Back
                        </button>

                        <button className="wolt-btn wolt-btn-primary" onClick={onLogin}>
                            Login
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}