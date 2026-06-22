import React from 'react';
import ImageUpload from '../components/ImageUpload';
import { CATEGORY_OPTIONS, PRODUCT_CATEGORIES, getLocationError, toggleCategoryInList, DEFAULT_TEMP_PRODUCT } from '../utils/ownerHomeHelpers';

// form where owners can set up their new restaurant and add menu items
export default function OwnerHomePageForm({
    formError,
    restaurant,
    setRestaurant,
    tempProduct,
    setTempProduct,
    locationErrors,
    setLocationErrors,
    onSubmit
}) {
    // updates the main restaurant state whenever they type something
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setRestaurant(prev => ({ ...prev, [name]: value }));
    };
    const handleLocationChange = (name, value) => {
        setRestaurant(prev => ({ ...prev, [name]: value }));
        setLocationErrors(prev => ({ ...prev, [name]: getLocationError(name, value) }));
    };

    // add or remove a category tag from the restaurant's list
    const handleCategoryToggle = (catValue) => {
        setRestaurant(prev => ({
            ...prev,
            categories: toggleCategoryInList(prev.categories, catValue)
        }));
    };

    // add products to the menu
    const handleAddProduct = () => {
        // don't let them add an invisible item or an item with no price
        if (!tempProduct.name || !tempProduct.price) return;

        setRestaurant(prev => ({
            ...prev,
            products: [...prev.products, tempProduct]
        }));

        setTempProduct(DEFAULT_TEMP_PRODUCT);
    };

    return (
        <div
            className="card shadow-sm mb-4 animate__animated animate__fadeIn"
            style={{ backgroundColor: 'var(--page-surface)', borderRadius: '16px', overflow: 'hidden' }}
        >
            <div
                className="card-header text-white fw-semibold p-3"
                style={{ backgroundColor: 'var(--brand-color)' }}
            >
                Register a New Restaurant
            </div>

            <div className="card-body p-4">
                {formError && <div className="alert alert-danger py-2">{formError}</div>}

                <form onSubmit={onSubmit}>
                    {/* basic info section: name and address*/}
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-bold" style={{ color: 'var(--text-color)' }}>
                                Restaurant Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                className="wolt-input w-100"
                                value={restaurant.name}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-bold" style={{ color: 'var(--text-color)' }}>
                                Address
                            </label>
                            <input
                                type="text"
                                name="address"
                                className="wolt-input w-100"
                                value={restaurant.address}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>
                    {/* map coordinates and hours section*/}
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-bold" style={{ color: 'var(--text-color)' }}>
                                Coordinates
                            </label>
                            <div className="d-flex gap-2">
                                <div className="w-50">
                                    <input
                                        type="number"
                                        step="any"
                                        name="lat"
                                        className={`wolt-input w-100 ${locationErrors.lat ? 'is-invalid' : ''}`}
                                        placeholder="Lat"
                                        value={restaurant.lat}
                                        onChange={(e) => handleLocationChange('lat', e.target.value)}
                                    />
                                    {locationErrors.lat && <div className="invalid-feedback d-block">{locationErrors.lat}</div>}
                                </div>
                                <div className="w-50">
                                    <input
                                        type="number"
                                        step="any"
                                        name="lng"
                                        className={`wolt-input w-100 ${locationErrors.lng ? 'is-invalid' : ''}`}
                                        placeholder="Lng"
                                        value={restaurant.lng}
                                        onChange={(e) => handleLocationChange('lng', e.target.value)}
                                    />
                                    {locationErrors.lng && <div className="invalid-feedback d-block">{locationErrors.lng}</div>}
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-bold" style={{ color: 'var(--text-color)' }}>
                                Opening Hours
                            </label>
                            <div className="d-flex gap-2">
                                <input
                                    type="time"
                                    name="open"
                                    className="wolt-input w-100"
                                    value={restaurant.open}
                                    onChange={handleInputChange}
                                />
                                <input
                                    type="time"
                                    name="close"
                                    className="wolt-input w-100"
                                    value={restaurant.close}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>
                    </div>
                    {/* restaurant categories*/}
                    <div className="row">
                        <div className="col-12 mb-3">
                            <label className="form-label fw-bold" style={{ color: 'var(--text-color)' }}>
                                Categories
                            </label>
                            <div className="d-flex flex-wrap gap-2">
                                {CATEGORY_OPTIONS.map(cat => (
                                    <button
                                        key={cat}
                                        type="button"
                                        // turn the button blue if it's currently selected, otherwise keep it grey
                                        className={`wolt-btn ${restaurant.categories.includes(cat) ? 'wolt-btn-primary' : 'wolt-btn-secondary'}`}
                                        onClick={() => handleCategoryToggle(cat)}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* restaurant image upload */}
                    <div className="row mb-3">
                        <div className="col-12">
                            <ImageUpload
                                label="Restaurant Logo/Image"
                                image={restaurant.image}
                                onImageChange={(img) => setRestaurant(prev => ({ ...prev, image: img }))}
                                onImageRemove={() => setRestaurant(prev => ({ ...prev, image: '' }))}
                                previewStyle={{ width: '100%', maxHeight: '150px', objectFit: 'cover', borderRadius: '8px' }}
                            />
                        </div>
                    </div>
                    {/* section to add menu items */}
                    <div className="border-top pt-3 mt-2 mb-3">
                        <label className="form-label fw-bold" style={{ color: 'var(--text-color)' }}>
                            Add Menu Items
                        </label>
                        {/* mini-form for creating a single dish */}
                        <div className="d-flex flex-column gap-2 mb-2">
                            <input
                                className="wolt-input w-100"
                                placeholder="Product Name"
                                value={tempProduct.name}
                                onChange={(e) => setTempProduct({ ...tempProduct, name: e.target.value })}
                            />
                            <input
                                className="wolt-input w-100"
                                placeholder="Price"
                                type="number"
                                value={tempProduct.price}
                                onChange={(e) => setTempProduct({ ...tempProduct, price: e.target.value })}
                            />
                            <textarea
                                className="wolt-input w-100"
                                placeholder="Description"
                                value={tempProduct.description}
                                onChange={(e) => setTempProduct({ ...tempProduct, description: e.target.value })}
                            />
                            <select
                                className="wolt-input w-100"
                                value={tempProduct.category}
                                onChange={(e) => setTempProduct({ ...tempProduct, category: e.target.value })}
                            >
                                {PRODUCT_CATEGORIES.map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                            <div className="mt-1 mb-2">
                                <ImageUpload
                                    label="Product Image"
                                    image={tempProduct.image}
                                    onImageChange={(img) => setTempProduct(prev => ({ ...prev, image: img }))}
                                    onImageRemove={() => setTempProduct(prev => ({ ...prev, image: '' }))}
                                    previewStyle={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                                />
                            </div>
                            <button type="button" className="wolt-btn wolt-btn-secondary" onClick={handleAddProduct}>
                                Add Item
                            </button>
                        </div>
                        {/* show a list of all the dishes they've added so far before hitting save */}
                        <ul className="list-unstyled">
                            {restaurant.products.map((p, i) => (
                                <li key={i} className="small" style={{ color: 'var(--text-color)' }}>
                                    • {p.name} ({p.category}) - {p.price}₪: {p.description}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="row mt-2">
                        <div className="col-12 text-end">
                            <button type="submit" className="wolt-btn wolt-btn-primary">
                                Save Restaurant
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}