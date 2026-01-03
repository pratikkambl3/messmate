import React, { useState } from 'react';
import { User } from '../../types';
import * as api from '../../services/apiService';
import { CloseIcon, CheckCircleIcon, XCircleIcon } from '../icons';

interface PasswordLoginModalProps {
    user: User;
    onClose: () => void;
    onLoginSuccess: (user: User) => void;
}

const PasswordLoginModal: React.FC<PasswordLoginModalProps> = ({ user, onClose, onLoginSuccess }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [attendanceResult, setAttendanceResult] = useState<{ success: boolean; message: string; user: User } | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const result = await api.loginDiner(user.name, password);

        if (result.success && result.user) {
            const finalUser = result.user;
            // On successful login, mark attendance immediately
            const attResult = await api.markAttendance(finalUser.uid);
            setIsLoading(false);

            setAttendanceResult({
                success: attResult.success,
                message: attResult.message,
                user: attResult.user || finalUser // Use the updated user if available
            });
        } else {
            setIsLoading(false);
            setError(result.error || 'Login failed.');
        }
    };

    const proceedToDashboard = () => {
        if (attendanceResult) {
            onLoginSuccess(attendanceResult.user);
        }
    };

    const renderContent = () => {
        if (attendanceResult) {
            return (
                <div className="p-6 text-center flex flex-col items-center gap-4">
                    {attendanceResult.success ? (
                        <CheckCircleIcon className="w-16 h-16 text-mess-green" />
                    ) : (
                        <XCircleIcon className="w-16 h-16 text-red-500" />
                    )}
                    <h2 className="text-2xl font-bold text-gray-800">
                        {attendanceResult.success ? 'Attendance Marked!' : 'Attendance Failed'}
                    </h2>
                    <p className="text-gray-600">
                        {attendanceResult.message}
                    </p>
                    <button
                        onClick={proceedToDashboard}
                        className="w-full bg-mess-green text-white font-bold py-3 px-4 rounded-md hover:bg-opacity-90 transition mt-4"
                    >
                        Go to Dashboard
                    </button>
                </div>
            );
        }

        return (
            <div className="p-6">
                <div className="flex flex-col items-center gap-4 mb-6">
                    <img src={user.photoUrl} alt={user.name} className="w-24 h-24 rounded-full shadow-md object-cover" />
                    <p className="text-xl font-semibold text-gray-700">Welcome, {user.name}</p>
                </div>
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label htmlFor="diner-password-modal" className="block text-sm font-medium text-gray-600">Password</label>
                        <input
                            type="password"
                            id="diner-password-modal"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-green focus:border-mess-green"
                            required
                            autoFocus
                        />
                    </div>
                    {error && <p className="text-sm text-red-500 text-center font-semibold">{error}</p>}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-mess-green text-white font-bold py-3 px-4 rounded-md hover:bg-opacity-90 transition disabled:bg-opacity-50 flex justify-center items-center"
                    >
                        {isLoading ? <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div> : 'Login & Mark Attendance'}
                    </button>
                </form>
            </div>
        );
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm animate-fade-in-up">
                <div className="p-6 border-b flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-800">
                        {attendanceResult ? 'Login Status' : 'Enter Password'}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-700">
                        <CloseIcon />
                    </button>
                </div>
                {renderContent()}
            </div>
        </div>
    );
};

export default PasswordLoginModal;