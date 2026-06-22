import React, { useState } from 'react';

// open eye icon for when you want to see the password
export const EyeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5 }}>
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
        <circle cx="12" cy="12" r="3"/>
    </svg>
);
// the closed eye icon with a slash through it for when the password is hidden
export const EyeOffIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5 }}>
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
        <path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
        <line x1="2" y1="2" x2="22" y2="22"/>
    </svg>
);

// a component for password fields that lets you toggle the visibility
export default function PasswordInput({ name, value, onChange, placeholder, error, required = false }) {
    const [show, setShow] = useState(false);

    return (
        <div className="position-relative">
            <input 
                // toggle between normal text and hidden dots based on our state
                type={show ? "text" : "password"} 
                name={name} 
                className={`wolt-input w-100 ${error ? 'is-invalid' : ''}`} 
                placeholder={placeholder || "Enter password"} 
                value={value} 
                onChange={onChange} 
                required={required}
                style={{ paddingRight: '45px' }}
            />
            <span 
                className="position-absolute top-50 translate-middle-y end-0 me-3" 
                style={{ cursor: 'pointer', zIndex: 10 }}
                onClick={() => setShow(!show)}
            >
                {/* show the matching icon based on what state we are in */}
                {show ? <EyeOffIcon /> : <EyeIcon />}
            </span>
            {error && <div className="text-danger small mt-1">{error}</div>}
        </div>
    );
}