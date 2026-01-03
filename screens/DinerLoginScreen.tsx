import React, { useState, useEffect, useMemo } from 'react';
import { User } from '../types';
import * as api from '../services/apiService';
import { ArrowLeftIcon } from '../components/icons';
import PasswordLoginModal from '../components/diner/PasswordLoginModal';

interface DinerLoginScreenProps {
  onLoginSuccess: (user: User) => void;
  onBackToMainLogin: () => void;
}

const DinerLoginScreen: React.FC<DinerLoginScreenProps> = ({ onLoginSuccess, onBackToMainLogin }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      const dinerUsers = await api.getUsers();
      setUsers(dinerUsers);
      setIsLoading(false);
    };
    fetchUsers();
  }, []);

  const filteredAndSortedUsers = useMemo(() => {
    return users
      .filter(user => user.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [users, searchTerm]);

  const handleProfileClick = (user: User) => {
    setSelectedUser(user);
  };

  const handleModalClose = () => {
    setSelectedUser(null);
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-4 relative">
          <header className="absolute top-0 left-0 p-4 z-20">
              <button 
                  onClick={onBackToMainLogin} 
                  className="flex items-center gap-2 text-gray-600 font-semibold hover:text-mess-orange transition-colors bg-white/70 backdrop-blur-sm p-2 px-4 rounded-lg shadow-sm"
              >
                  <ArrowLeftIcon />
                  <span>Back to Main Login</span>
              </button>
          </header>
          <div className="w-full max-w-4xl mx-auto">
              <div className="text-center my-8">
                  <h1 className="text-4xl font-bold text-mess-green">Select Your Profile</h1>
                  <p className="text-gray-500 mt-2">Find your profile, click on it, and enter your password to log in.</p>
              </div>

              {/* Search Bar */}
              <div className="mb-8 sticky top-4 z-10">
                  <input
                      type="text"
                      placeholder="Search for your name..."
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                      className="w-full p-4 border-2 border-gray-300 rounded-full shadow-lg focus:ring-mess-green focus:border-mess-green transition"
                  />
              </div>

              {/* Profiles Grid */}
              {isLoading ? (
                  <div className="text-center p-8">Loading profiles...</div>
              ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                      {filteredAndSortedUsers.map(user => (
                          <div 
                              key={user.uid} 
                              onClick={() => handleProfileClick(user)}
                              className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center justify-center gap-3 text-center cursor-pointer transform hover:scale-105 hover:shadow-xl transition-all duration-200"
                          >
                              <img 
                                  src={user.photoUrl} 
                                  alt={user.name}
                                  className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
                              />
                              <p className="font-semibold text-gray-800">{user.name}</p>
                          </div>
                      ))}
                  </div>
              )}
          </div>
      </div>
      {selectedUser && (
        <PasswordLoginModal 
          user={selectedUser}
          onClose={handleModalClose}
          onLoginSuccess={onLoginSuccess}
        />
      )}
    </>
  );
};

export default DinerLoginScreen;