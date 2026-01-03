import React, { useState } from 'react';
import { User } from './types';
import LoginScreen from './screens/LoginScreen';
import AdminDashboard from './screens/AdminDashboard';
import DinerLoginScreen from './screens/DinerLoginScreen';
import DinerDashboard from './screens/DinerDashboard';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'login' | 'admin' | 'diner_login' | 'diner_dashboard'>('login');

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    if (user.role === 'admin') {
      setCurrentView('admin');
    } else {
      setCurrentView('diner_dashboard');
    }
  };
  
  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
  };

  const startDinerLogin = () => {
      setCurrentView('diner_login');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'login':
        return <LoginScreen onLogin={handleLogin} onStartDinerLogin={startDinerLogin} />;
      case 'admin':
        return currentUser && <AdminDashboard admin={currentUser} onLogout={handleLogout} onAdminUpdate={setCurrentUser} />;
      case 'diner_login':
        return <DinerLoginScreen onLoginSuccess={handleLogin} onBackToMainLogin={() => setCurrentView('login')} />;
      case 'diner_dashboard':
        return currentUser && <DinerDashboard diner={currentUser} onLogout={handleLogout} />;
      default:
        return <LoginScreen onLogin={handleLogin} onStartDinerLogin={startDinerLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {renderContent()}
    </div>
  );
};

export default App;