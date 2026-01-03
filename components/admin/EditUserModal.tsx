import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import * as api from '../../services/apiService';
import { CloseIcon, UserGroupIcon, CameraIcon } from '../icons';
import CameraCaptureModal from './CameraCaptureModal';

interface EditUserModalProps {
    user: User;
    onClose: () => void;
    onUserUpdated: (user: User) => void;
}

const EditUserModal: React.FC<EditUserModalProps> = ({ user, onClose, onUserUpdated }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [mealsPerDay, setMealsPerDay] = useState('2');
    const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (user) {
            setName(user.name);
            setPhone(user.phone || '');
            setMealsPerDay(user.mealsPerDay.toString());
            setPhotoDataUrl(user.photoUrl);
        }
    }, [user]);

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoDataUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCapture = (dataUrl: string) => {
        setPhotoDataUrl(dataUrl);
        setIsCameraOpen(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password && password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        if (password && password.length < 6) {
            setError('New password must be at least 6 characters long.');
            return;
        }

        const meals = parseInt(mealsPerDay, 10);

        if (name.trim() === '' || phone.trim() === '') {
            setError('Name and Phone Number are required.');
            return;
        }
         if (isNaN(meals) || meals < 1) {
            setError('Meals per day must be at least 1.');
            return;
        }
        
        const updates = {
            name,
            phone,
            mealsPerDay: meals,
            ...(password && { password }), // Only include password if it's set
            ...(photoDataUrl !== user.photoUrl && { photoDataUrl: photoDataUrl || undefined }),
        };

        setIsLoading(true);
        const result = await api.updateUser(user.uid, updates);
        setIsLoading(false);

        if (result.success && result.user) {
            onUserUpdated(result.user);
            onClose();
        } else {
            setError(result.error || 'Failed to update user.');
        }
    };

    return (
        <>
            <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
                    <div className="p-6 border-b flex justify-between items-center">
                        <h2 className="text-xl font-bold text-gray-800">Edit Diner Details</h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-700">
                            <CloseIcon />
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                         <div className="flex flex-col items-center gap-4">
                             <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden ring-2 ring-offset-2 ring-mess-orange">
                                    {photoDataUrl ? (
                                        <img src={photoDataUrl} alt={user.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <UserGroupIcon className="w-12 h-12 text-gray-400" />
                                    )}
                                </div>
                             <div className="flex gap-2">
                                <label htmlFor="edit-photo-upload" className="cursor-pointer px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 text-sm">
                                    Upload Photo
                                </label>
                                <input id="edit-photo-upload" type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
                                <button type="button" onClick={() => setIsCameraOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-800 text-sm">
                                    <CameraIcon className="w-4 h-4" />
                                    Capture Photo
                                </button>
                             </div>
                        </div>

                        <div>
                            <label htmlFor="edit-name" className="block text-sm font-medium text-gray-700">Full Name (serves as username)</label>
                            <input type="text" id="edit-name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange"/>
                        </div>
                        <div>
                            <label htmlFor="edit-phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input type="tel" id="edit-phone" value={phone} onChange={e => setPhone(e.target.value)} required className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange"/>
                        </div>
                         <div>
                            <label htmlFor="edit-meals" className="block text-sm font-medium text-gray-700">Meals Per Day</label>
                            <input type="number" id="edit-meals" value={mealsPerDay} onChange={e => setMealsPerDay(e.target.value)} min="1" required className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange"/>
                        </div>
                         <div className="border-t pt-4 mt-4">
                            <p className="text-sm text-gray-500 mb-2">To reset the password, enter a new one below. Otherwise, leave blank.</p>
                             <div>
                                <label htmlFor="edit-password"className="block text-sm font-medium text-gray-700">New Password</label>
                                <input type="password" id="edit-password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange" />
                            </div>
                             <div>
                                <label htmlFor="edit-confirmPassword"className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                                <input type="password" id="edit-confirmPassword" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange" />
                            </div>
                        </div>


                        {error && <p className="text-sm text-red-500 text-center font-semibold">{error}</p>}
                        
                        <div className="pt-2 flex justify-end gap-3">
                            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300">Cancel</button>
                            <button type="submit" disabled={isLoading} className="px-4 py-2 bg-mess-green text-white rounded-lg font-semibold hover:bg-opacity-90 disabled:bg-opacity-50 flex items-center justify-center min-w-[120px]">
                                {isLoading ? <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div> : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            {isCameraOpen && <CameraCaptureModal onClose={() => setIsCameraOpen(false)} onCapture={handleCapture} />}
        </>
    );
};

export default EditUserModal;