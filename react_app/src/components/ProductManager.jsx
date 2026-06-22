import React from 'react';

// a component that lists all the food items, lets the owner click one to edit it, delete it, or add new ones.
export default function ProductManager({
    products,
    categoryOrder,
    editingProduct,
    setEditingProduct,
    newProduct,
    setNewProduct,
    handleProductImageChange,
    handleSaveProduct,
    handleDeleteProduct
}) {
    return (
        <>
            <h4 className="mb-3">Menu</h4>
            {/* loop through the categories one by one */}
            {categoryOrder.map((cat) => (
                <div key={cat} className="mb-4">
                    <h5 className="text-secondary">{cat}</h5>
                    {/* grab only the products that belong in this specific category */}
                    {products
                        .filter((p) => p.category === cat)
                        .map((prod) => (
                            <div key={prod.id}>
                                {/* the main card for a single menu item */}
                                <div
                                    className="custom-app-card p-3 mb-2"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() =>
                                        setEditingProduct(
                                            editingProduct?.id === prod.id
                                                ? null
                                                : prod
                                        )
                                    }
                                >
                                    <div className="d-flex gap-3 align-items-center">
                                        <img
                                            src={
                                                prod.image ||
                                                '/images/defaultProduct.png'
                                            }
                                            alt={prod.name}
                                            className="rounded-3 shadow-sm"
                                            style={{
                                                width: '60px',
                                                height: '60px',
                                                objectFit: 'cover'
                                            }}
                                        />

                                        <div className="flex-grow-1">
                                            <div className="d-flex justify-content-between">
                                                <strong>{prod.name}</strong>
                                                <span>{prod.price}₪</span>
                                            </div>

                                            <div className="d-flex justify-content-between mt-1">
                                                <small className="text-muted">
                                                    {prod.description}
                                                </small>
                                                {/* trash button to remove the item entirely */}
                                                <button
                                                    className="wolt-btn wolt-btn-secondary"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleDeleteProduct(
                                                            e,
                                                            prod.id
                                                        );
                                                    }}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* if they clicked a specific product, show the edit form right under it */}
                                {editingProduct?.id === prod.id && (
                                    <form
                                        onSubmit={(e) =>
                                            handleSaveProduct(e, true)
                                        }
                                        className="custom-app-card p-3 mb-3"
                                    >
                                        {/* edit name */}
                                        <input
                                            className="wolt-input w-100 mb-2"
                                            value={editingProduct.name}
                                            onChange={(e) =>
                                                setEditingProduct({
                                                    ...editingProduct,
                                                    name: e.target.value
                                                })
                                            }
                                        />
                                        {/* edit price */}
                                        <input
                                            className="wolt-input w-100 mb-2"
                                            type="number"
                                            value={editingProduct.price}
                                            onChange={(e) =>
                                                setEditingProduct({
                                                    ...editingProduct,
                                                    price: e.target.value
                                                })
                                            }
                                        />
                                        {/* edit description */}
                                        <textarea
                                            className="wolt-input w-100 mb-2"
                                            value={editingProduct.description}
                                            onChange={(e) =>
                                                setEditingProduct({
                                                    ...editingProduct,
                                                    description:
                                                        e.target.value
                                                })
                                            }
                                        />
                                        {/* edit category */}
                                        <select
                                            className="wolt-input w-100 mb-2"
                                            value={editingProduct.category}
                                            onChange={(e) =>
                                                setEditingProduct({
                                                    ...editingProduct,
                                                    category: e.target.value
                                                })
                                            }
                                        >
                                            {categoryOrder.map((c) => (
                                                <option key={c} value={c}>
                                                    {c}
                                                </option>
                                            ))}
                                        </select>
                                        {/* replace image */}
                                        <label className="wolt-btn wolt-btn-secondary">
                                            📷 Upload Image
                                            <input
                                                type="file"
                                                accept="image/*"
                                                style={{ display: 'none' }}
                                                onChange={(e) =>
                                                    handleProductImageChange(
                                                        e,
                                                        true
                                                    )
                                                }
                                            />
                                        </label>

                                        <button
                                            type="submit"
                                            className="wolt-btn wolt-btn-primary w-100 mt-2"
                                        >
                                            Update
                                        </button>
                                    </form>
                                )}
                            </div>
                        ))}
                </div>
            ))}
            {/* a form to add a new item*/}
            <form
                onSubmit={(e) => handleSaveProduct(e, false)}
                className="custom-app-card p-4 mt-4"
            >
                <h4>Add New Product</h4>

                <input
                    className="wolt-input w-100 mb-2"
                    placeholder="Name"
                    value={newProduct.name}
                    onChange={(e) =>
                        setNewProduct({
                            ...newProduct,
                            name: e.target.value
                        })
                    }
                />

                <input
                    className="wolt-input w-100 mb-2"
                    placeholder="Price"
                    type="number"
                    value={newProduct.price}
                    onChange={(e) =>
                        setNewProduct({
                            ...newProduct,
                            price: e.target.value
                        })
                    }
                />

                <textarea
                    className="wolt-input w-100 mb-2"
                    placeholder="Description"
                    value={newProduct.description}
                    onChange={(e) =>
                        setNewProduct({
                            ...newProduct,
                            description: e.target.value
                        })
                    }
                />

                <select
                    className="wolt-input w-100 mb-3"
                    value={newProduct.category}
                    onChange={(e) =>
                        setNewProduct({
                            ...newProduct,
                            category: e.target.value
                        })
                    }
                >
                    <option value="" disabled hidden>
                        Select category
                    </option>
                    {categoryOrder.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>

                <label className="wolt-btn wolt-btn-secondary">
                    📷 Upload Image
                    <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) =>
                            handleProductImageChange(e, false)
                        }
                    />
                </label>

                <button
                    type="submit"
                    className="wolt-btn wolt-btn-primary w-100 mt-2"
                >
                    Add Product
                </button>
            </form>
        </>
    );
}