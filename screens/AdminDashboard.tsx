import React, { useState } from 'react';
import { User } from '../types';
import { LogoutIcon, UsersIcon, ReportIcon, MealIcon, SettingsIcon, DashboardIcon } from '../components/icons';
import UserManagementTab from '../components/admin/UserManagementTab';
import ReportsTab from '../components/admin/ReportsTab';
import MealsTab from '../components/admin/MealsTab';
import AdminSettingsTab from '../components/admin/AdminSettingsTab';
import DashboardTab from '../components/admin/DashboardTab';

interface AdminDashboardProps {
  admin: User;
  onLogout: () => void;
  onAdminUpdate: (user: User) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ admin, onLogout, onAdminUpdate }) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardTab />;
      case 'users':
        return <UserManagementTab />;
      case 'reports':
        return <ReportsTab />;
      case 'meals':
        return <MealsTab />;
      case 'settings':
        return <AdminSettingsTab admin={admin} onAdminUpdated={onAdminUpdate} />;
      default:
        return null;
    }
  };

  return (
    <div className="md:flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white text-gray-800 shadow-lg">
        <div className="p-5 border-b">
          <h2 className="text-2xl font-bold text-mess-orange">MessMate</h2>
          <p className="text-sm text-gray-500">Admin Panel</p>
        </div>
        <nav className="flex md:flex-col p-2">
          <TabButton icon={<DashboardIcon />} label="Dashboard" isActive={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <TabButton icon={<UsersIcon />} label="Users" isActive={activeTab === 'users'} onClick={() => setActiveTab('users')} />
          <TabButton icon={<ReportIcon />} label="Reports" isActive={activeTab === 'reports'} onClick={() => setActiveTab('reports')} />
          <TabButton icon={<MealIcon />} label="Meals" isActive={activeTab === 'meals'} onClick={() => setActiveTab('meals')} />
          <TabButton icon={<SettingsIcon />} label="Settings" isActive={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
        </nav>
        <div className="p-5 mt-auto border-t absolute bottom-0 w-full md:w-64">
           <div className="flex items-center gap-3">
              <img src={admin.photoUrl} alt={admin.name} className="w-10 h-10 rounded-full" />
              <div>
                <p className="font-semibold">{admin.name}</p>
                <p className="text-xs text-gray-500">{admin.email}</p>
              </div>
           </div>
           <button onClick={onLogout} className="w-full mt-4 flex items-center justify-center gap-2 text-red-500 font-semibold bg-red-100 p-2 rounded-lg hover:bg-red-200 transition">
              <LogoutIcon className="w-5 h-5"/> Logout
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

const TabButton: React.FC<{ icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void; }> = ({ icon, label, isActive, onClick }) => (
    <button onClick={onClick} className={`flex-1 md:w-full flex items-center gap-3 p-3 my-1 rounded-lg text-left font-semibold transition ${isActive ? 'bg-mess-orange text-white' : 'hover:bg-orange-100'}`}>
        {icon}
        {label}
    </button>
);


export default AdminDashboard;