import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';
import ImageUpload from './ImageUpload';

// a tab where users can view and update their basic profile info
export default function PersonalInfoTab({ userData, onRefresh }) {
    const { setUser } = useAuth();
    // track if the user is just looking at their info, or actively trying to change it
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    // hold the draft changes while they type in the form
    const [profileForm, setProfileForm] = useState({ 
        displayName: userData?.displayName || '', 
        phone: userData?.phone || '', 
        image: userData?.image || '' 
    });

    // save the updated info to the database
    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            const response = await AuthenticatedFetch(`/api/users`, {
                method: 'PUT', 
                body: JSON.stringify(profileForm)
            });
            if (!response.ok) throw new Error("Failed to update profile info");
            // immediately update the little profile picture in the top navbar without needing a full page reload
            sessionStorage.setItem('avatar', profileForm.image);
            setUser(prev => ({ ...prev, avatar: profileForm.image }));

            setIsEditingProfile(false);
            await onRefresh();
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div>
            <h4 className="mb-4">Personal Information</h4>
            <form onSubmit={handleUpdateProfile}>
                <div className="text-center mb-4 d-flex flex-column align-items-center">
                    {/* if they clicked edit, show the upload component */}
                    {isEditingProfile ? (
                        <ImageUpload 
                            image={profileForm.image} 
                            onImageChange={(img) => setProfileForm(prev => ({ ...prev, image: img }))}
                            onImageRemove={() => setProfileForm(prev => ({ ...prev, image: '' }))}
                            previewStyle={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '50%' }}
                        />
                    ) : (
                        <img 
                            src={userData?.image || '/images/defaultUserPicture.png'} 
                            alt="Profile Preview" 
                            className="rounded-circle shadow-sm mb-3" 
                            style={{ width: '120px', height: '120px', objectFit: 'cover', border: '3px solid var(--brand-color)' }} 
                        />
                    )}
                </div>
                <div className="mb-3"><label className="form-label fw-semibold text-muted">Username</label><input type="text" className="wolt-input w-100" value={userData?.name || ''} disabled /></div>
                {/* these inputs are disabled unless the user clicked the 'Edit Profile' button */}
                <div className="mb-3"><label className="form-label fw-semibold">Display Name</label><input type="text" className="wolt-input w-100" value={profileForm.displayName} onChange={e => setProfileForm({...profileForm, displayName: e.target.value})} disabled={!isEditingProfile} /></div>
                <div className="mb-4"><label className="form-label fw-semibold">Phone Number</label><input type="text" className="wolt-input w-100" value={profileForm.phone} onChange={e => setProfileForm({...profileForm, phone: e.target.value})} disabled={!isEditingProfile} /></div>
                
                {isEditingProfile ? (
                    <div className="d-flex gap-2">
                        <button type="submit" className="wolt-btn wolt-btn-primary">Save Changes</button>
                        <button type="button" className="wolt-btn wolt-btn-secondary"
                        // if they cancel, wipe out any typing they did and put the old data back
                        onClick={() => { setIsEditingProfile(false); setProfileForm({ displayName: userData.displayName, phone: userData.phone, image: userData.image }); }}>Cancel
                        </button>
                    </div>
                ) : (
                    <button type="button" className="wolt-btn wolt-btn-secondary" onClick={() => setIsEditingProfile(true)}>✏️ Edit Profile</button>
                )}
            </form>
        </div>
    );
}