import React, { useState, useEffect } from 'react';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';

// takes a flat list of item IDs and groups them up.
const buildProductCounts = (products = []) => {
    const productCounts = {};

    products.forEach((id) => {
        productCounts[id] = (productCounts[id] || 0) + 1;
    });

    return productCounts;
};

// get the restaurant name by it's ID
const fetchRestaurantName = async (restaurantId) => {
    const restRes = await AuthenticatedFetch(`/api/restaurants/${restaurantId}`);

    if (!restRes.ok) {
        return 'Unknown Restaurant';
    }

    const restData = await restRes.json();
    return restData.name || 'Unknown Restaurant';
};

// go through the list of items and fetch the details for each one
const fetchOrderItems = async (restaurantId, productCounts) => {
    let calculatedTotal = 0;
    const fetchedItems = [];

    for (const [productId, quantity] of Object.entries(productCounts)) {
        const prodRes = await AuthenticatedFetch(
            `/api/restaurants/${restaurantId}/products/${productId}`
        );

        if (!prodRes.ok) {
            continue;
        }

        const prodData = await prodRes.json();
        // push the data into our array
        fetchedItems.push({
            id: productId,
            name: prodData.name,
            quantity,
            price: prodData.price
        });
        // do the math to keep a running total of the bill
        calculatedTotal += prodData.price * quantity;
    }

    return {
        items: fetchedItems,
        total: calculatedTotal
    };
};

// a component that renders one line of the receipt
function OrderItemRow({ item }) {
    return (
        <li className="d-flex justify-content-between align-items-center mb-2">
            <span>
                <span className="fw-bold me-3 text-primary">{item.quantity}x</span>
                <span className="fw-medium">{item.name}</span>
            </span>
        </li>
    );
}

export default function OrderDetails({ order }) {
    // states to hold the details once we fetch them
    const [restaurantName, setRestaurantName] = useState('Loading...');
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const fetchOrderData = async () => {
            try {
                // get the restaurant's name
                const name = await fetchRestaurantName(order.restaurantId);
                setRestaurantName(name);
                // count the items and fetch their prices/names
                const productCounts = buildProductCounts(order.products);
                const result = await fetchOrderItems(order.restaurantId, productCounts);
                // save everything to state so it shows up on screen
                setItems(result.items);
                setTotal(result.total);
            } catch (err) {
                console.error('Error fetching populated order details:', err);
                setRestaurantName('Unknown Restaurant');
                setItems([]);
                setTotal(0);
            }
        };

        if (order && order.restaurantId) {
            fetchOrderData();
        }
    }, [order]);

    return (
        <div className="custom-app-card mb-4 p-4">
            <div className="card-body p-0">
                <div
                    className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3"
                    style={{ borderColor: 'var(--navbar-border)' }}
                >
                    <h4 className="card-title m-0">{restaurantName}</h4>
                    <span className="badge rounded-pill bg-light text-dark">
                        Completed
                    </span>
                </div>
                {/* the list of products of the order */}
                <ul className="list-unstyled mb-4">
                    {items.map((item) => (
                        <OrderItemRow key={item.id} item={item} />
                    ))}
                </ul>

                <div className="d-flex justify-content-between align-items-center pt-2">
                    <span className="fw-bold text-muted">Total</span>
                    <span className="fw-bold fs-5 text-primary">₪{total}</span>
                </div>
            </div>
        </div>
    );
}