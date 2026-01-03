import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import * as api from '../../services/apiService';
import AddUserModal from './AddUserModal';
import RefillBalanceModal from './RefillBalanceModal';
import EditUserModal from './EditUserModal';
import { PlusIcon } from '../icons';

const UserManagementTab: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
    const [isRefillModalOpen, setIsRefillModalOpen] = useState(false);
    const [userToRefill, setUserToRefill] = useState<User | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [userToEdit, setUserToEdit] = useState<User | null>(null);

    useEffect(() => {
        api.getUsers().then(data => {
            setUsers(data);
            setIsLoading(false);
        });
    }, []);

    const openRefillModal = (user: User) => {
        setUserToRefill(user);
        setIsRefillModalOpen(true);
    };

    const handleRefillSuccess = (updatedUser: User) => {
        setUsers(currentUsers => currentUsers.map(u => u.uid === updatedUser.uid ? updatedUser : u));
        setIsRefillModalOpen(false);
        setUserToRefill(null);
        alert(`Successfully refilled balance for ${updatedUser.name}. New balance is ₹${updatedUser.balance.toLocaleString('en-IN')}.`);
    };

    const openEditModal = (user: User) => {
        setUserToEdit(user);
        setIsEditModalOpen(true);
    };

    const handleUserUpdated = (updatedUser: User) => {
        setUsers(currentUsers => currentUsers.map(u => u.uid === updatedUser.uid ? updatedUser : u));
        setIsEditModalOpen(false);
        setUserToEdit(null);
        alert(`Successfully updated details for ${updatedUser.name}.`);
    };

    const handleDelete = async (user: User) => {
        if (window.confirm(`Are you sure you want to delete ${user.name}? This action cannot be undone.`)) {
            const result = await api.deleteUser(user.uid);
            if(result.success) {
                setUsers(currentUsers => currentUsers.filter(u => u.uid !== user.uid));
                alert(`${user.name} has been deleted.`);
            } else {
                alert('Failed to delete user.');
            }
        }
    };

    const handleUserAdded = (newUser: User) => {
        setUsers(currentUsers => [newUser, ...currentUsers]);
    };
    
    const filteredUsers = users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()));

    if (isLoading) {
        return <div className="text-center p-8">Loading users...</div>;
    }

    return (
        <>
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <h1 className="text-3xl font-bold text-gray-800">User Management</h1>
                    <button onClick={() => setIsAddUserModalOpen(true)} className="w-full sm:w-auto bg-mess-green text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition flex items-center justify-center gap-2">
                        <PlusIcon className="w-5 h-5" /> Add New Diner
                    </button>
                </div>
                <input 
                    type="text"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full max-w-sm p-3 border border-gray-300 rounded-lg"
                />
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Balance</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined On</th>
                                <th scope="col" className="relative px-6 py-3">
                                    <span className="sr-only">Actions</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredUsers.map(user => (
                                <tr key={user.uid}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10">
                                                <img className="h-10 w-10 rounded-full" src={user.photoUrl} alt="" />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                                <div className="text-sm text-gray-500">{user.phone}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${user.balance < 350 ? 'text-red-500' : 'text-gray-900'}`}>
                                        ₹{user.balance.toLocaleString('en-IN')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                                        <button onClick={() => openEditModal(user)} className="text-blue-600 hover:text-blue-800 font-bold">
                                            Edit
                                        </button>
                                        <button onClick={() => openRefillModal(user)} className="text-mess-green hover:text-green-800 font-bold">
                                            Refill
                                        </button>
                                        <button onClick={() => handleDelete(user)} className="text-red-500 hover:text-red-700 font-bold">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {isAddUserModalOpen && <AddUserModal onClose={() => setIsAddUserModalOpen(false)} onUserAdded={handleUserAdded} />}
            {isRefillModalOpen && userToRefill && (
                <RefillBalanceModal 
                    user={userToRefill}
                    onClose={() => setIsRefillModalOpen(false)}
                    onRefillSuccess={handleRefillSuccess}
                />
            )}
            {isEditModalOpen && userToEdit && (
                <EditUserModal
                    user={userToEdit}
                    onClose={() => setIsEditModalOpen(false)}
                    onUserUpdated={handleUserUpdated}
                />
            )}
        </>
    );
};

export default UserManagementTab;