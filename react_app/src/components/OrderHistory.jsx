import React, { useState, useEffect } from 'react';
import OrderDetails from '../components/OrderDetails';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';

export default function OrderHistory() {
    // hold the list of past orders, and loading and error states so the UI doesn't look broken
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // grab the orders from the server
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                // ask the backend for the current user's order history
                const response = await AuthenticatedFetch('/api/orders');
                if (!response.ok) throw new Error('Failed to fetch orders');
                // parse the data and save it to our state
                const data = await response.json();
                setOrders(data);
            } catch (err) {
                console.error("Error fetching orders:", err);
                setError('Could not load your orders. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) return <div className="text-center"><div className="spinner-border text-primary"></div></div>;

    if (error) return <div className="alert alert-danger text-center">{error}</div>;
    // if they haven't bought anything yet, show a message accordingly
    if (orders.length === 0) return (
        <div className="custom-app-card p-5 text-center">
            <h4>No orders yet</h4>
            <p>Your order history is empty.</p>
        </div>
    );

    return (
        <div>
            <h2 className="mb-4 text-primary">Order History</h2>
            <div className="row">
                <div className="col-12 col-md-8 offset-md-2">
                    {/* loop through all their past orders and render them */}
                    {orders.map(order => (
                        <OrderDetails key={order.id || order._id} order={order} />
                    ))}
                </div>
            </div>
        </div>
    );
}