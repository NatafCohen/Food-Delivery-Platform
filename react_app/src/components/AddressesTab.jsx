import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';
import { validateLatitude, validateLongitude } from '../utils/validators';

export default function AddressesTab({ userData, onRefresh }) {
    const { user } = useAuth();
    // state to open/close the add address form
    const [showAddAddressForm, setShowAddAddressForm] = useState(false);
    // keep track of what the user types in the new address form
    const [newAddress, setNewAddress] = useState({ label: '', address: '', lat: '', lng: '' });
    const [addressErrors, setAddressErrors] = useState({});

    // update state when user types lat/lng and check for errors
    const handleAddressLocationChange = (name, value) => {
        setNewAddress(prev => ({ ...prev, [name]: value }));
        let errorMsg = '';
        if (name === 'lat') errorMsg = validateLatitude(value);
        if (name === 'lng') errorMsg = validateLongitude(value);
        setAddressErrors(prev => ({ ...prev, [name]: errorMsg }));
    };

    // save the new address to the database
    const handleAddAddress = async (e) => {
        e.preventDefault();
        // don't let them save if there are errors or missing information
        if (addressErrors.lat || addressErrors.lng || !newAddress.lat || !newAddress.lng) {
            alert("Please fix location errors before saving.");
            return;
        }
        try {
            // make sure lat and lng are real numbers, not strings
            const payload = { label: newAddress.label, address: newAddress.address, location: { lat: parseFloat(newAddress.lat), lng: parseFloat(newAddress.lng) } };
            // send it to our API
            const response = await AuthenticatedFetch(`/api/users/${user.id}/addresses`, { method: 'POST', body: JSON.stringify(payload) });
            if (!response.ok) throw new Error("Failed to add address");
            await onRefresh();
            setShowAddAddressForm(false);
            setNewAddress({ label: '', address: '', lat: '', lng: '' });
        } catch (err) { alert(err.message); }
    };

    // delete an address
    const handleDeleteAddress = async (addressId) => {
        try {
            const response = await AuthenticatedFetch(`/api/users/${user.id}/addresses/${addressId}`, { method: 'DELETE' });
            if (!response.ok) throw new Error("Failed to delete address");
            // update the list
            await onRefresh();
        } catch (err) { alert(err.message); }
    };

    // make an address the currently active one
    const handleSetActive = async (addressId) => {
        try {
            const response = await AuthenticatedFetch(`/api/users/${user.id}/addresses/${addressId}/active`, { method: 'PATCH' });
            if (!response.ok) throw new Error("Failed to set active address");
            await onRefresh();
        } catch (err) { alert(err.message); }
    };

    // mark a specific address as "Home"
    const handleSetHome = async (addressId) => {
        try {
            const response = await AuthenticatedFetch(`/api/users/${user.id}/addresses/${addressId}/home`, { method: 'PATCH' });
            if (!response.ok) throw new Error("Failed to set home address");
            await onRefresh();
        } catch (err) { alert(err.message); }
    };

    // separate the home address from the rest so we can show it at the top
    const homeAddress = userData?.addresses?.find(addr => addr.isHome);
    const otherAddresses = userData?.addresses?.filter(addr => !addr.isHome) || [];

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="m-0">My Addresses</h4>
                <button className="wolt-btn wolt-btn-secondary" onClick={() => setShowAddAddressForm(!showAddAddressForm)}>
                    {showAddAddressForm ? 'Cancel' : '+ Add New'}
                </button>
            </div>
            {/* The form to add a new address */}
            {showAddAddressForm && (
                <div className="card p-3 mb-4 border-0 rounded-3" style={{ backgroundColor: 'var(--navbar-bg)' }}>
                    <form onSubmit={handleAddAddress}>
                        <div className="row g-2">
                            <div className="col-md-6"><input required placeholder="Label (e.g., Work)" type="text" className="wolt-input w-100" value={newAddress.label} onChange={e => setNewAddress({...newAddress, label: e.target.value})} /></div>
                            <div className="col-md-6"><input required placeholder="Full Address" type="text" className="wolt-input w-100" value={newAddress.address} onChange={e => setNewAddress({...newAddress, address: e.target.value})} /></div>
                            <div className="col-md-6">
                                <input required placeholder="Latitude" type="number" step="any" className={`wolt-input w-100 ${addressErrors.lat ? 'is-invalid' : ''}`} value={newAddress.lat} onChange={e => handleAddressLocationChange('lat', e.target.value)} />
                                {addressErrors.lat && <div className="invalid-feedback d-block">{addressErrors.lat}</div>}
                            </div>
                            <div className="col-md-6">
                                <input required placeholder="Longitude" type="number" step="any" className={`wolt-input w-100 ${addressErrors.lng ? 'is-invalid' : ''}`} value={newAddress.lng} onChange={e => handleAddressLocationChange('lng', e.target.value)} />
                                {addressErrors.lng && <div className="invalid-feedback d-block">{addressErrors.lng}</div>}
                            </div>
                            <div className="col-12 mt-2"><button type="submit" className="wolt-btn wolt-btn-primary w-100 btn-sm">Save Address</button></div>
                        </div>
                    </form>
                </div>
            )}
            {/* Show the Home address first */}
            {homeAddress && (
                <div className="mb-4">
                    <h6 className="text-muted border-bottom pb-2 mb-3">🏡 Home Address</h6>
                    <div className={`card p-3 rounded-3 border-0 ${homeAddress.isActive ? 'border-start border-info border-4' : ''}`} style={{ backgroundColor: 'var(--navbar-bg)' }}>
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 className="mb-1 d-flex align-items-center gap-2" style={{ color: 'var(--text-color)' }}>
                                    {homeAddress.label}
                                    <span className="badge bg-success small text-white">Home</span>
                                    {homeAddress.isActive && <span className="badge small text-white" style={{ backgroundColor: 'var(--brand-color)' }}>Active</span>}
                                </h6>
                                <p className="text-muted small mb-0">{homeAddress.address}</p>
                            </div>
                            <div className="d-flex gap-1">
                                {!homeAddress.isActive && <button className="wolt-btn wolt-btn-secondary py-0 px-2 small" style={{fontSize: '0.75rem', borderRadius: '50rem'}} onClick={() => handleSetActive(homeAddress.id)}>Active</button>}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {otherAddresses.length > 0 && (
                <div>
                    <h6 className="text-muted border-bottom pb-2 mb-3">📍 Other Addresses</h6>
                    <div className="d-flex flex-column gap-2">
                        {otherAddresses.map(addr => (
                            <div className={`card p-3 rounded-3 border-0 ${addr.isActive ? 'border-start border-info border-4' : ''}`} key={addr.id} style={{ backgroundColor: 'var(--navbar-bg)' }}>
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h6 className="mb-1 d-flex align-items-center gap-2" style={{ color: 'var(--text-color)' }}>
                                            {addr.label}
                                            {addr.isActive && <span className="badge small text-white" style={{ backgroundColor: 'var(--brand-color)' }}>Active</span>}
                                        </h6>
                                        <p className="text-muted small mb-0">{addr.address}</p>
                                    </div>
                                    <div className="d-flex gap-2 mt-2">
                                        {!addr.isActive && <button className="wolt-btn wolt-btn-secondary" onClick={() => handleSetActive(addr.id)}>Active</button>}
                                        <button className="wolt-btn wolt-btn-primary" onClick={() => handleSetHome(addr.id)}>Home</button>
                                        <button className="wolt-btn wolt-btn-secondary" onClick={() => handleDeleteAddress(addr.id)}>✕</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}