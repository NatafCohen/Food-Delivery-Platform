import React from 'react';

// form for owners to update their restaurant's main details
export default function RestaurantInfoEditor({
    restaurant,
    setRestaurant,
    errors,
    handleLocationChange,
    handleImageChange,
    handleUpdateRestaurant
}) {
    return (
        // trigger the save function when they hit the button at the bottom
        <form onSubmit={handleUpdateRestaurant} className="custom-app-card p-4 mb-5">
            <h4 className="mb-3">Edit Restaurant</h4>
            {/* the restaurant's name */}
            <input
                className="wolt-input w-100 mb-2"
                value={restaurant.name}
                onChange={(e) =>
                    setRestaurant({ ...restaurant, name: e.target.value })
                }
            />
            {/* the physical address */}
            <input
                className="wolt-input w-100 mb-2"
                value={restaurant.address}
                onChange={(e) =>
                    setRestaurant({ ...restaurant, address: e.target.value })
                }
            />
            {/* map coordinates */}
            <div className="row mb-2">
                <div className="col-6">
                    <input
                        className={`wolt-input w-100 ${errors.lat ? 'is-invalid' : ''}`}
                        placeholder="Lat"
                        value={restaurant.lat}
                        onChange={(e) =>
                            handleLocationChange('lat', e.target.value)
                        }
                    />
                    {/* show a red warning if the latitude is invalid */}
                    {errors.lat && (
                        <div className="invalid-feedback d-block">
                            {errors.lat}
                        </div>
                    )}
                </div>

                <div className="col-6">
                    <input
                        className={`wolt-input w-100 ${errors.lng ? 'is-invalid' : ''}`}
                        placeholder="Lng"
                        value={restaurant.lng}
                        onChange={(e) =>
                            handleLocationChange('lng', e.target.value)
                        }
                    />
                    {/* show a red warning if the longitude is invalid */}
                    {errors.lng && (
                        <div className="invalid-feedback d-block">
                            {errors.lng}
                        </div>
                    )}
                </div>
            </div>
            {/* Opening hours */}
            <div className="d-flex gap-2 mb-3">
                <input
                    type="time"
                    className="wolt-input w-100"
                    value={restaurant.open}
                    onChange={(e) =>
                        setRestaurant({ ...restaurant, open: e.target.value })
                    }
                />
                <input
                    type="time"
                    className="wolt-input w-100"
                    value={restaurant.close}
                    onChange={(e) =>
                        setRestaurant({ ...restaurant, close: e.target.value })
                    }
                />
            </div>
            {/* categories */}
            <div className="d-flex flex-wrap gap-2 mb-3">
                {[
                    'Italian',
                    'Asian',
                    'Burgers',
                    'Cafe',
                    'Desserts',
                    'Vegan',
                    'Meat'
                ].map((cat) => (
                    <button
                        key={cat}
                        type="button"
                        // highlight the button blue if this category is already active
                        className={`wolt-btn ${
                            restaurant.categories.includes(cat)
                                ? 'wolt-btn-primary'
                                : 'wolt-btn-secondary'
                        }`}
                        onClick={() =>
                            setRestaurant((prev) => ({
                                ...prev,
                                // if the category is added, remove it. if it's not, add it.
                                categories: prev.categories.includes(cat)
                                    ? prev.categories.filter((c) => c !== cat)
                                    : [...prev.categories, cat]
                            }))
                        }
                    >
                        {cat}
                    </button>
                ))}
            </div>
            {/* the main cover photo for the restaurant */}
            <div className="mb-3">
                <label className="form-label fw-semibold d-block">
                    Restaurant Logo/Image
                </label>

                <label
                    className="wolt-btn wolt-btn-secondary m-0"
                    style={{ cursor: 'pointer' }}
                >
                    📷 Upload Image
                    <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={handleImageChange}
                    />
                </label>

                {restaurant.image && (
                    <div className="mt-3 text-center">
                        <img
                            src={restaurant.image}
                            alt="Restaurant Preview"
                            className="img-thumbnail rounded shadow-sm"
                            style={{
                                width: '100%',
                                maxHeight: '150px',
                                objectFit: 'cover'
                            }}
                        />
                    </div>
                )}
            </div>

            <button type="submit" className="wolt-btn wolt-btn-primary w-100">
                Save Changes
            </button>
        </form>
    );
}