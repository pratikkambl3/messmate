import React, { useState } from 'react';
import { User } from '../../types';
import * as api from '../../services/apiService';
import { CloseIcon } from '../icons';

interface RefillBalanceModalProps {
    user: User;
    onClose: () => void;
    onRefillSuccess: (updatedUser: User) => void;
}

const RefillBalanceModal: React.FC<RefillBalanceModalProps> = ({ user, onClose, onRefillSuccess }) => {
    const [amount, setAmount] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        const refillAmount = parseInt(amount, 10);

        if (isNaN(refillAmount) || refillAmount <= 0) {
            setError('Please enter a valid, positive amount.');
            return;
        }

        setIsLoading(true);
        const result = await api.refillBalance(user.uid, refillAmount);
        setIsLoading(false);

        if (result.success && result.user) {
            onRefillSuccess(result.user);
        } else {
            setError('Failed to refill balance. Please try again.');
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
                <div className="p-6 border-b flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-800">Refill Balance</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-700">
                        <CloseIcon />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <p>Refilling balance for <span className="font-bold">{user.name}</span>.</p>
                    <p>Current Balance: <span className="font-semibold">₹{user.balance.toLocaleString('en-IN')}</span></p>
                    <div>
                        <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Refill Amount (₹)</label>
                        <input 
                            type="number" 
                            id="amount" 
                            value={amount} 
                            onChange={e => setAmount(e.target.value)} 
                            required 
                            min="1"
                            autoFocus
                            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange"
                            placeholder="e.g., 1000"
                        />
                    </div>

                    {error && <p className="text-sm text-red-500">{error}</p>}
                    
                    <div className="pt-2 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300">Cancel</button>
                        <button type="submit" disabled={isLoading} className="px-4 py-2 bg-mess-green text-white rounded-lg font-semibold hover:bg-opacity-90 disabled:bg-opacity-50 flex items-center justify-center min-w-[120px]">
                            {isLoading ? <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div> : 'Confirm Refill'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RefillBalanceModal;