import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';

import RestaurantInfoEditor from './RestaurantInfoEditor';
import ProductManager from './ProductManager';

// the control panel for an owner to edit their existing restaurant and menu
export default function OwnerManagement() {
    // grab the restaurant ID from the URL
    const { id } = useParams();
    const navigate = useNavigate();
    // hold all the general info about the restaurant itself
    const [restaurant, setRestaurant] = useState({
        name: '',
        address: '',
        lat: '',
        lng: '',
        open: '',
        close: '',
        categories: [],
        image: ''
    });
    // hold the list of all current menu items
    const [products, setProducts] = useState([]);
    // state for the blank form used to create a brand new dish
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        description: '',
        category: '',
        image: ''
    });

    // if the user clicks an existing dish to edit it, we hold its data here
    const [editingProduct, setEditingProduct] = useState(null);

    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState({});

    // the standard order we want our menu categories to be sorted in
    const categoryOrder = ['Starters', 'Mains', 'Desserts', 'Drinks'];
    // fetch all the restaurant details and the menu from the server.
    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            // grab the restaurant info
            const res = await AuthenticatedFetch(`/api/restaurants/${id}`);
            const data = await res.json();

            setRestaurant({
                name: data.name || '',
                address: data.address || '',
                lat: data.location?.lat || '',
                lng: data.location?.lng || '',
                open: data.openingHours?.open || '',
                close: data.openingHours?.close || '',
                categories: data.categories || [],
                image: data.image || ''
            });

            // grab the actual menu items
            const prodRes = await AuthenticatedFetch(`/api/restaurants/${id}/products`);
            const prodData = await prodRes.json();

            setProducts(prodData);
        } catch (err) {
            alert("Error loading data.");
        } finally {
            setLoading(false);
        }
    }, [id]);

    // run the fetch function as soon as the page loads
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // make sure the owner types real numbers
    const handleLocationChange = (name, value) => {
        setRestaurant(prev => ({ ...prev, [name]: value }));

        let errorMsg = '';
        if (!value.toString().trim()) errorMsg = `${name} is required.`;
        else if (isNaN(value)) errorMsg = "Must be a number.";

        setErrors(prev => ({ ...prev, [name]: errorMsg }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        // convert the image file into a string the browser can display instantly
        const reader = new FileReader();
        reader.onloadend = () =>
            setRestaurant(prev => ({ ...prev, image: reader.result }));
        reader.readAsDataURL(file);
    };

    const handleProductImageChange = (e, isUpdate) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            // figure out if we are adding an image to a new dish, or changing an existing one
            if (isUpdate) {
                setEditingProduct(prev => ({ ...prev, image: reader.result }));
            } else {
                setNewProduct(prev => ({ ...prev, image: reader.result }));
            }
        };
        reader.readAsDataURL(file);
    };

    // sends the updated restaurant info back to the server to be saved
    const handleUpdateRestaurant = async (e) => {
        e.preventDefault();

        if (errors.lat || errors.lng) return;

        await AuthenticatedFetch(`/api/restaurants/${id}`, {
            method: 'PATCH',
            body: JSON.stringify({
                name: restaurant.name,
                address: restaurant.address,
                location: {
                    lat: parseFloat(restaurant.lat),
                    lng: parseFloat(restaurant.lng)
                },
                openingHours: {
                    open: restaurant.open,
                    close: restaurant.close
                },
                categories: restaurant.categories,
                // if they deleted the image, put a default one back in
                image: restaurant.image || '/images/defaultRestaurant.png'
            })
        });

        navigate('/owner-home-page');
    };
    // sends a new or updated dish back to the server to be saved
    const handleSaveProduct = async (e, isUpdate) => {
        e.preventDefault();

        const data = isUpdate ? editingProduct : newProduct;

        await AuthenticatedFetch(
            `/api/restaurants/${id}/products/${isUpdate ? editingProduct.id : ''}`,
            {
                method: isUpdate ? 'PATCH' : 'POST',
                body: JSON.stringify(data)
            }
        );

        setEditingProduct(null);
        setNewProduct({
            name: '',
            price: '',
            description: '',
            category: '',
            image: ''
        });

        fetchData();
    };

    // delete product from the menu
    const handleDeleteProduct = async (e, pid) => {
        e.stopPropagation();

        await AuthenticatedFetch(
            `/api/restaurants/${id}/products/${pid}`,
            { method: 'DELETE' }
        );

        fetchData();
    };

    if (loading) return <div className="text-center">Loading..</div>;

    return (
        <div>
            {/* a bottun to go back to the home page */}
            <button
                className="wolt-btn wolt-btn-secondary mb-4"
                onClick={() => navigate('/owner-home-page')}
            >
                ← Back
            </button>

            <RestaurantInfoEditor
                restaurant={restaurant}
                setRestaurant={setRestaurant}
                errors={errors}
                handleLocationChange={handleLocationChange}
                handleImageChange={handleImageChange}
                handleUpdateRestaurant={handleUpdateRestaurant}
            />

            <ProductManager
                products={products}
                categoryOrder={categoryOrder}
                editingProduct={editingProduct}
                setEditingProduct={setEditingProduct}
                newProduct={newProduct}
                setNewProduct={setNewProduct}
                handleProductImageChange={handleProductImageChange}
                handleSaveProduct={handleSaveProduct}
                handleDeleteProduct={handleDeleteProduct}
            />
        </div>
    );
}