import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PasswordInput from '../components/PasswordInput';

// main login page where users and owners sign in to access their accounts
export default function LoginForm() {
    const { login } = useAuth(); 
    const navigate = useNavigate();
    // keep track of the form data, whether they are logging in as an owner or user, and loading state
    const [credentials, setCredentials] = useState({
        username: '',
        password: ''
    });
    const [isOwner, setIsOwner] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // standard input handler
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCredentials(prev => ({ ...prev, [name]: value }));
        setError(''); 
    };

    // handles the login logic when they hit the button
    const handleSubmit = async (e) => {
        e.preventDefault();
        // validation to make sure they filled in the fields
        if (!credentials.username.trim() || !credentials.password) {
            setError("Please enter both username and password.");
            return;
        }

        setLoading(true);
        setError('');

        const result = await login(credentials.username, credentials.password, isOwner ? 'owner' : 'user');
        
        setLoading(false);
        // if successful, send them to their homepage based on their role
        if (result.success) {
            if (isOwner) {
                navigate('/owner-home-page'); 
            } else {
                navigate('/'); 
            } 
        } else {
            setError(result.error || "Login failed. Please check your credentials.");
        }
    };

    return (
        <div className="d-flex justify-content-center w-100">
            <div className="custom-app-card p-4 w-100" style={{ maxWidth: '450px' }}>

                <h2
                    className="text-center mb-4"
                    style={{ color: 'var(--brand-color)' }}
                >
                    {isOwner ? 'Owner Login' : 'User Login'}
                </h2>

                {error && (
                    <div className="alert alert-danger py-2 text-center small">
                        {error}
                    </div>
                )}
                {/* toggle buttons to switch between customer and owner modes */}
                <div className="d-flex justify-content-center mb-4 gap-3">
                    <button
                        type="button"
                        onClick={() => setIsOwner(false)}
                        className={`wolt-btn ${!isOwner ? 'wolt-btn-primary' : 'wolt-btn-secondary'}`}
                    >
                        User
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsOwner(true)}
                        className={`wolt-btn ${isOwner ? 'wolt-btn-primary' : 'wolt-btn-secondary'}`}
                    >
                        Owner
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Username field */}
                    <div className="mb-3">
                        <label className="form-label fw-semibold">
                            Username
                        </label>

                        <input
                            type="text"
                            name="username"
                            className="wolt-input w-100"
                            placeholder="Enter your username"
                            value={credentials.username}
                            onChange={handleInputChange}
                            disabled={loading}
                        />
                    </div>
                    {/* Password field */}
                    <div className="mb-4">
                        <label className="form-label fw-semibold">Password</label>
                        <PasswordInput 
                            name="password" 
                            placeholder="Enter your password"
                            value={credentials.password} 
                            onChange={handleInputChange} 
                        />
                    </div>
                    {/* submit button */}
                    <button
                        type="submit"
                        className="wolt-btn wolt-btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>
                {/* link to the registration page for new users */}
                <div className="text-center mt-4 small">
                    New to Wolt?{' '}
                    <Link
                        to="/register"
                        className="fw-bold text-decoration-none"
                        style={{ color: 'var(--brand-color)' }}
                    >
                        Create an account
                    </Link>
                </div>
            </div>
        </div>
    );
}