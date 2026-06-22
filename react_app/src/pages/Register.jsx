import React from 'react';
import { useLocation } from 'react-router-dom';
import UserRegisterForm from './RegisterForm';
import OwnerRegisterForm from './ownerRegisterForm';

// the main Registration Page wrapper
// it decides which registration form to show based on the current URL path.
export default function Register() {
    const location = useLocation();
    // Check the URL path to see if it contains "owner"
    const isOwner = location.pathname.includes('owner');

    return (
        <div className="d-flex justify-content-center w-100">
            <div style={{ maxWidth: '550px', width: '100%' }}>
                <div className="custom-app-card p-4">
                    <h2 className="text-center mb-4" style={{ color: 'var(--brand-color)' }}>
                        {/* update the page title */}
                        {isOwner ? 'Owner Register' : 'User Register'}
                    </h2>
                    {/* choose the right form component based on the role */}
                    {isOwner ? <OwnerRegisterForm /> : <UserRegisterForm />}
                </div>
            </div>
        </div>
    );
}