import React from 'react';
import { Link } from 'react-router-dom';

// page that shows up after the user successfully places an order
export default function OrderSuccess() {
    return (
        <div className="d-flex justify-content-center align-items-center py-5">
            <div className="custom-app-card p-5 text-center" style={{ maxWidth: '500px', width: '100%' }}>
                
                <div className="mb-3" style={{ fontSize: '5rem' }}>
                    🛵
                </div>
                
                <h1 className="mb-3 text-primary">
                    Yay! Order Placed!
                </h1>
                
                <p className="fs-5 mb-5 opacity-75">
                    Your order has been sent to the kitchen and is being prepared. 
                    Get ready for some delicious food!
                </p>
                {/* button to send them back to home page */}
                <div className="d-flex flex-column gap-3">
                    <Link to="/" className="wolt-btn wolt-btn-secondary w-100 text-decoration-none">
                        Back to Home
                    </Link>
                </div>
                
            </div>
        </div>
    );
}