import React from 'react';

// a component that gives the right status badge of a restaurant
export default function RestaurantStatusBadge({ isOpen, closingSoon, extraClasses = "" }) {
    // if the restaurant is closed for the day, show a red badge
    if (!isOpen) {
        return <span className={`badge bg-danger-subtle text-danger ${extraClasses}`}>🕒 Closed</span>;
    }
    // if they are still open but about to close, show a yellow warning badge
    if (closingSoon) {
        return <span className={`badge bg-warning-subtle text-warning-emphasis ${extraClasses}`}>🕒 Closing soon!</span>;
    }
    // if they are fully open, show a green badge
    return <span className={`badge bg-success-subtle text-success ${extraClasses}`}>🕒 Open</span>;
}