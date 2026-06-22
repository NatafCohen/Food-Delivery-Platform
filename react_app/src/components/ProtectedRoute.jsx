import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// guard for restaurant owners
export function OwnerRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading) return null;
    
    // Check if logged in and if the role is 'owner'
    if (!user || user.role !== 'owner') {
        return <Navigate to="/login" replace />;
    }
    return children;
}

// guard for users
export function UserRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading) return null;
    
    // check if logged in and if the role is 'user'
    if (!user || user.role !== 'user') {
        return <Navigate to="/login" replace />;
    }
    return children;
}