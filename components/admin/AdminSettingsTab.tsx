import React, { useState } from 'react';
import { User } from '../../types';
import * as api from '../../services/apiService';

interface AdminSettingsTabProps {
    admin: User;
    onAdminUpdated: (updatedAdmin: User) => void;
}

const AdminSettingsTab: React.FC<AdminSettingsTabProps> = ({ admin, onAdminUpdated }) => {
    const [email, setEmail] = useState(admin.email || '');
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        if (newPassword && newPassword !== confirmNewPassword) {
            setError("New passwords do not match.");
            return;
        }
        if (newPassword && newPassword.length < 6) {
            setError("New password must be at least 6 characters long.");
            return;
        }
        if ((newPassword || email !== admin.email) && !currentPassword) {
            setError("Current password is required to make changes.");
            return;
        }

        setIsSaving(true);
        const updates = {
            email,
            ...(newPassword && { newPassword }),
            ...(currentPassword && { currentPassword }),
        };

        const result = await api.updateAdminCredentials(admin.uid, updates);
        setIsSaving(false);

        if (result.success && result.user) {
            onAdminUpdated(result.user);
            setSuccessMessage('Your details have been updated successfully!');
            // Clear password fields after successful update for security
            setCurrentPassword('');
            setNewPassword('');
            setConfirmNewPassword('');
        } else {
            setError(result.error || 'Failed to update details.');
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Admin Settings</h1>
            <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="adminEmail" className="block text-sm font-medium text-gray-700">Admin Email</label>
                        <input
                            type="email"
                            id="adminEmail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange"
                        />
                    </div>

                    <div className="border-t pt-6 space-y-4">
                        <p className="text-sm text-gray-500">To change your password, fill out the fields below. Enter your current password to save any changes.</p>
                        <div>
                            <label htmlFor="currentPassword"className="block text-sm font-medium text-gray-700">Current Password</label>
                            <input
                                type="password"
                                id="currentPassword"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange"
                                placeholder="Required to save changes"
                            />
                        </div>
                        <div>
                            <label htmlFor="newPassword"className="block text-sm font-medium text-gray-700">New Password</label>
                            <input
                                type="password"
                                id="newPassword"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange"
                                placeholder="Leave blank to keep current"
                            />
                        </div>
                        <div>
                            <label htmlFor="confirmNewPassword"className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                            <input
                                type="password"
                                id="confirmNewPassword"
                                value={confirmNewPassword}
                                onChange={(e) => setConfirmNewPassword(e.target.value)}
                                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange"
                            />
                        </div>
                    </div>

                    {error && <p className="text-sm text-red-500 text-center font-semibold">{error}</p>}
                    {successMessage && <p className="text-sm text-mess-green text-center font-semibold">{successMessage}</p>}

                    <div className="flex justify-end pt-2">
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="px-6 py-2 bg-mess-green text-white rounded-lg font-semibold hover:bg-opacity-90 disabled:bg-opacity-50 flex items-center min-w-[150px] justify-center"
                        >
                            {isSaving ? (
                                <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
                                    Saving...
                                </>
                            ) : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminSettingsTab;
