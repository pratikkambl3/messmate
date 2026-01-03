import React, { useState, useEffect, useMemo } from 'react';
import * as api from '../../services/apiService';
import { Transaction } from '../../types';

interface EnrichedTransaction extends Transaction {
    userName: string;
    userPhoto: string;
}

const ReportsTab: React.FC = () => {
    const [transactions, setTransactions] = useState<EnrichedTransaction[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        startDate: '',
        endDate: '',
    });

    useEffect(() => {
        api.getAllTransactions().then(data => {
            setTransactions(data);
            setIsLoading(false);
        });
    }, []);

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const filteredTransactions = useMemo(() => {
        return transactions.filter(tx => {
            const txDate = new Date(tx.date);
            const startDate = filters.startDate ? new Date(filters.startDate) : null;
            const endDate = filters.endDate ? new Date(filters.endDate) : null;

            if (startDate && txDate < startDate) return false;
            if (endDate) {
                 // Include the whole day
                endDate.setHours(23, 59, 59, 999);
                if (txDate > endDate) return false;
            }
            if (filters.search && !tx.userName.toLowerCase().includes(filters.search.toLowerCase())) {
                return false;
            }
            return true;
        });
    }, [transactions, filters]);

    if (isLoading) {
        return <div className="text-center p-8">Loading reports...</div>;
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Transaction Reports</h1>
            
            <div className="bg-white p-4 rounded-lg shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                    type="text"
                    name="search"
                    placeholder="Search by diner name..."
                    value={filters.search}
                    onChange={handleFilterChange}
                    className="p-2 border border-gray-300 rounded-lg"
                />
                 <input
                    type="date"
                    name="startDate"
                    value={filters.startDate}
                    onChange={handleFilterChange}
                    className="p-2 border border-gray-300 rounded-lg"
                />
                 <input
                    type="date"
                    name="endDate"
                    value={filters.endDate}
                    onChange={handleFilterChange}
                    className="p-2 border border-gray-300 rounded-lg"
                />
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                 <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Diner</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {filteredTransactions.map(tx => (
                            <tr key={tx.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <img className="h-10 w-10 rounded-full" src={tx.userPhoto} alt={tx.userName}/>
                                        <div className="ml-4 font-medium text-gray-900">{tx.userName}</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${tx.type === 'refill' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {tx.type} {tx.mealType ? `(${tx.mealType})` : ''}
                                    </span>
                                </td>
                                 <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${tx.type === 'deduct' ? 'text-red-500' : 'text-green-600'}`}>
                                    {tx.type === 'deduct' ? '-' : '+'}₹{tx.amount.toLocaleString('en-IN')}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(tx.date).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
};

export default ReportsTab;
