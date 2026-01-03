import React, { useState } from 'react';
import { User } from '../types';
import { loginAdmin } from '../services/apiService';
import { CloseIcon } from '../components/icons';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onStartDinerLogin: () => void;
}

// Admin Login Modal Component (kept within LoginScreen for simplicity as it's only used here)
const AdminLoginModal: React.FC<{ onClose: () => void; onLogin: (user: User) => void; }> = ({ onClose, onLogin }) => {
    const [email, setEmail] = useState('admin@messmate.com');
    const [password, setPassword] = useState('password123');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleAdminLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        const result = await loginAdmin(email, password);
        setIsLoading(false);
        if (result.success && result.user) {
            onLogin(result.user);
        } else {
            setError(result.error || 'Login failed.');
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm animate-fade-in-up">
                <div className="p-6 border-b flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-800">Admin Login</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-700">
                        <CloseIcon />
                    </button>
                </div>
                <form onSubmit={handleAdminLogin} className="p-6 space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-600">Email</label>
                        <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)}
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange"
                            required autoFocus
                        />
                    </div>
                    <div>
                        <label htmlFor="password"className="block text-sm font-medium text-gray-600">Password</label>
                        <input type="password" id="password" value={password} onChange={e => setPassword(e.target.value)}
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-mess-orange focus:border-mess-orange"
                            required
                        />
                    </div>
                    {error && <p className="text-sm text-red-500 text-center font-semibold">{error}</p>}
                    <button type="submit" disabled={isLoading}
                        className="w-full bg-mess-orange text-white font-bold py-3 px-4 rounded-md hover:bg-opacity-90 transition disabled:bg-opacity-50 flex justify-center items-center"
                    >
                        {isLoading ? <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div> : 'Login'}
                    </button>
                </form>
            </div>
        </div>
    );
};


const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onStartDinerLogin }) => {
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 relative">
        <div className="w-full max-w-md text-center">
          <div className="mb-12">
              <h1 className="text-5xl font-bold text-mess-orange">MessMate</h1>
              <p className="text-gray-500 mt-2 text-lg">Smart Attendance & Canteen Management</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
              <h2 className="text-2xl font-semibold text-center text-gray-700">Welcome Diners!</h2>
              <p className="text-gray-600">Please proceed to find your profile and mark your attendance for today's meal.</p>
               <button onClick={onStartDinerLogin}
                  className="w-full bg-mess-green text-white font-bold py-4 px-4 rounded-md hover:bg-opacity-90 transition text-lg shadow-md hover:shadow-lg"
                >
                  Proceed to Diner Login
                </button>
          </div>
        </div>

        <div className="absolute bottom-4 right-4">
            <button onClick={() => setIsAdminLoginOpen(true)} className="text-sm text-gray-500 hover:text-mess-orange font-semibold transition">
                Admin Login
            </button>
        </div>
      </div>
      
      {isAdminLoginOpen && <AdminLoginModal onClose={() => setIsAdminLoginOpen(false)} onLogin={onLogin} />}
    </>
  );
};

export default LoginScreen;