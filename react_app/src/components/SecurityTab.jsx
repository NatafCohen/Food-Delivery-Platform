import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';
import { validatePassword } from '../utils/validators';
import PasswordInput from './PasswordInput';

// tab where users can manage their account security
export default function SecurityTab() {
    const { user } = useAuth();
    // keep track of whether we are looking at the main security menu or the password form
    const [securitySubView, setSecuritySubView] = useState('menu');
    // hold the passwords in state while the user types them in
    const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    // UI states to show success or error alerts
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    // function to handle the password swap when they hit submit
    const handleChangePassword = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');
        // check if the new password meets our rules
        const passErr = validatePassword(passwordForm.newPassword);
        if (passErr) {
            setErrorMessage(passErr);
            setTimeout(() => setErrorMessage(''), 4000);
            return;
        }
        // make sure they didn't make a typo when confirming the new password
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            setErrorMessage("New passwords do not match");
            setTimeout(() => setErrorMessage(''), 4000);
            return;
        }
        try {
            // send the old and new passwords to the server
            const response = await AuthenticatedFetch(`/api/users/${user.id}/password`, {
                method: 'PATCH',
                body: JSON.stringify({ currentPassword: passwordForm.currentPassword, newPassword: passwordForm.newPassword })
            });
            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.error?.message || "Failed to update password");
            }
            setSuccessMessage("Password updated successfully!🔒");
            setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (err) {
            setErrorMessage(err.message);
            setTimeout(() => setErrorMessage(''), 4000);
        }
    };

    return (
        <div>
            <h4 className="mb-4">Security</h4>
            {/* show our success or error alerts at the top if we have any */}
            {successMessage && <div className="alert alert-success border-0 shadow-sm rounded-3 py-2 text-center fw-bold">{successMessage}</div>}
            {errorMessage && <div className="alert alert-danger border-0 shadow-sm rounded-3 py-2 text-center fw-bold">⚠️ {errorMessage}</div>}
            
            {securitySubView === 'menu' ? (
                <div className="list-group">
                    <button className="wolt-btn wolt-btn-secondary d-flex justify-content-between align-items-center p-3 mb-2" onClick={() => setSecuritySubView('password')}>
                        <div className="text-start">
                            <h6 className="mb-0">Change Password</h6>
                            <small style={{ opacity: 0.8 }}>Update your account password to stay secure.</small>
                        </div>
                        <span className="fs-5">🔑</span>
                    </button>
                </div>
            ) : (
                /* If they clicked the button, show the password change form */
                <div className="animate__animated animate__fadeIn">
                    <button className="wolt-btn wolt-btn-secondary mb-4" onClick={() => { setSecuritySubView('menu'); setErrorMessage(''); }}>&larr; Back to Menu</button>
                    <form onSubmit={handleChangePassword}>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Current Password</label>
                            <PasswordInput name="currentPassword" placeholder="Enter current password" value={passwordForm.currentPassword} onChange={e => setPasswordForm({...passwordForm, currentPassword: e.target.value})} required={true} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">New Password</label>
                            <PasswordInput name="newPassword" placeholder="Enter new password" value={passwordForm.newPassword} onChange={e => setPasswordForm({...passwordForm, newPassword: e.target.value})} required={true} />
                        </div>
                        <div className="mb-4">
                            <label className="form-label fw-semibold">Confirm New Password</label>
                            <PasswordInput name="confirmPassword" placeholder="Re-enter new password" value={passwordForm.confirmPassword} onChange={e => setPasswordForm({...passwordForm, confirmPassword: e.target.value})} required={true} />
                        </div>
                        <button type="submit" className="wolt-btn wolt-btn-primary">Update Password</button>
                    </form>
                </div>
            )}
        </div>
    );
}