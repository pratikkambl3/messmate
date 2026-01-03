import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import * as api from '../../services/apiService';
import { UsersIcon, CheckCircleIcon, XCircleIcon } from '../icons';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg flex items-center gap-4">
        <div className={`p-3 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-gray-500 text-sm font-medium">{title}</p>
            <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);


const DashboardTab: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const dinerUsers = await api.getUsers();
            setUsers(dinerUsers);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    const today = new Date().toISOString().split('T')[0];
    const todayFormatted = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    const dinersToday = users.filter(user => 
        user.attendance.some(att => att.startsWith(today))
    );

    const lowBalanceDiners = users.filter(user => user.balance < 150);

    if (isLoading) {
        return <div className="text-center p-8">Loading dashboard...</div>;
    }

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard 
                    title="Total Diners" 
                    value={users.length} 
                    icon={<UsersIcon className="w-6 h-6 text-white"/>}
                    color="bg-blue-500"
                />
                 <StatCard 
                    title="Diners Today" 
                    value={dinersToday.length} 
                    icon={<CheckCircleIcon className="w-6 h-6 text-white"/>}
                    color="bg-mess-green"
                />
                 <StatCard 
                    title="Low Balance Accounts" 
                    value={lowBalanceDiners.length} 
                    icon={<XCircleIcon className="w-6 h-6 text-white"/>}
                    color="bg-red-500"
                />
            </div>
            
            {/* Detailed Lists */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Today's Attendance List */}
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-bold text-gray-800 mb-1">Today's Attendance</h2>
                    <p className="text-sm text-gray-500 mb-4">{todayFormatted}</p>
                    <div className="max-h-80 overflow-y-auto">
                        {dinersToday.length > 0 ? (
                            <ul className="space-y-3">
                                {dinersToday.map(user => (
                                    <li key={user.uid} className="flex items-center gap-3 p-2 rounded-md bg-gray-50">
                                        <img src={user.photoUrl} alt={user.name} className="w-10 h-10 rounded-full" />
                                        <span className="font-semibold text-gray-700">{user.name}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                             <p className="text-gray-500 text-center py-10">No attendance marked yet for today.</p>
                        )}
                    </div>
                </div>

                {/* Low Balance List */}
                 <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Low Balance Diners (&lt; ₹150)</h2>
                     <div className="max-h-80 overflow-y-auto">
                        {lowBalanceDiners.length > 0 ? (
                            <ul className="space-y-3">
                                {lowBalanceDiners.map(user => (
                                    <li key={user.uid} className="flex items-center justify-between gap-3 p-2 rounded-md bg-red-50">
                                        <div className="flex items-center gap-3">
                                            <img src={user.photoUrl} alt={user.name} className="w-10 h-10 rounded-full" />
                                            <span className="font-semibold text-gray-700">{user.name}</span>
                                        </div>
                                        <span className="font-bold text-red-600">₹{user.balance.toLocaleString('en-IN')}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500 text-center py-10">All diners have sufficient balance.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardTab;
