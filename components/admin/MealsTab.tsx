import React, { useState, useEffect } from 'react';
import { Meal } from '../../types';
import * as api from '../../services/apiService';

const MealsTab: React.FC = () => {
    const [config, setConfig] = useState<Meal | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        api.getMealConfig().then(data => {
            setConfig(data);
            setIsLoading(false);
        });
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (!config) return;
        const { name, value } = e.target;
        setConfig({
            ...config,
            [name]: name === 'description' ? value : parseFloat(value) || 0,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!config) return;

        setError('');
        setIsSaving(true);
        
        const result = await api.updateMealConfig(
            config.dailyCost,
            config.lunchCost,
            config.dinnerCost,
            config.description
        );
        
        setIsSaving(false);

        if (result.success && result.config) {
            setConfig(result.config);
            alert('Meal configuration updated successfully!');
        } else {
            setError('Failed to update configuration.');
        }
    };

    if (isLoading) {
        return <div className="text-center p-8">Loading meal configuration...</div>;
    }

    if (!config) {
        return <div className="text-center p-8 text-red-500">Could not load configuration.</div>;
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Meal Configuration</h1>
            <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="dailyCost" className="block text-sm font-medium text-gray-700">Cost Per Meal (₹)</label>
                        <input
                            type="number"
                            id="dailyCost"
                            name="dailyCost"
                            value={config.dailyCost}
                            onChange={handleChange}
                            min="0"
                            required
                            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange"
                        />
                        <p className="mt-1 text-xs text-gray-500">This amount is deducted for each meal attendance.</p>
                    </div>
                    
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">What's Included in One Meal?</label>
                        <textarea
                            id="description"
                            name="description"
                            value={config.description}
                            onChange={handleChange}
                            rows={3}
                            required
                            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange"
                            placeholder="e.g., Dal, Rice, 2 Rotis, Seasonal Veg, Salad"
                        />
                    </div>

                    {error && <p className="text-sm text-red-500">{error}</p>}
                    
                    <div className="flex justify-end">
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
                <div className="mt-6 border-t pt-4">
                    <p className="text-sm text-gray-500">Last updated: {new Date(config.updatedAt).toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
};

export default MealsTab;