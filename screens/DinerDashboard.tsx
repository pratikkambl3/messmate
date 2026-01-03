
import React, { useState, useEffect } from 'react';
import { User, Transaction } from '../types';
import { LogoutIcon } from '../components/icons';
import { getDinerTransactions } from '../services/apiService';
import { MEAL_CONFIG } from '../constants';

interface DinerDashboardProps {
  diner: User;
  onLogout: () => void;
}

const DinerDashboard: React.FC<DinerDashboardProps> = ({ diner, onLogout }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    getDinerTransactions(diner.uid).then(setTransactions);
  }, [diner.uid]);

  const mealsLeft = Math.floor(diner.balance / MEAL_CONFIG.dailyCost);
  const attendanceStreak = diner.attendance.length; // Simplified streak calculation

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8">
      <div className="max-w-2xl mx-auto">
        <header className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4">
                <img src={diner.photoUrl} alt={diner.name} className="w-16 h-16 rounded-full shadow-md" />
                <div>
                    <p className="text-gray-500">Welcome back,</p>
                    <h1 className="text-3xl font-bold text-gray-800">{diner.name}</h1>
                </div>
            </div>
            <button onClick={onLogout} className="flex items-center gap-2 text-red-500 font-semibold bg-red-100 p-2 px-4 rounded-lg hover:bg-red-200 transition">
              <LogoutIcon className="w-5 h-5"/> <span className="hidden sm:inline">Logout</span>
           </button>
        </header>

        <main className="space-y-6">
            {/* Balance Card */}
            <div className={`p-8 rounded-xl shadow-lg text-white ${diner.balance < 350 ? 'bg-red-500' : 'bg-mess-orange'}`}>
                <p className="text-lg opacity-80">Remaining Balance</p>
                <p className="text-5xl font-bold tracking-tight">₹{diner.balance.toLocaleString('en-IN')}</p>
                {diner.balance < 350 && <p className="mt-2 font-semibold">Low balance! Please refill soon.</p>}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 <div className="bg-white p-6 rounded-xl shadow-lg">
                    <p className="text-gray-500">Meals Left (Approx.)</p>
                    <p className="text-3xl font-bold text-mess-green">{mealsLeft}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <p className="text-gray-500">Attendance Streak</p>
                    <p className="text-3xl font-bold text-mess-green">{attendanceStreak} Days</p>
                </div>
            </div>

             {/* Transaction History */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Transactions</h2>
                <ul className="space-y-3">
                    {transactions.map(tx => (
                        <li key={tx.id} className="flex justify-between items-center border-b pb-2">
                            <div>
                                <p className="font-semibold capitalize">{tx.type} ({tx.mealType || ''})</p>
                                <p className="text-sm text-gray-500">{new Date(tx.date).toLocaleDateString()}</p>
                            </div>
                            <p className={`font-bold ${tx.type === 'deduct' ? 'text-red-500' : 'text-mess-green'}`}>
                                {tx.type === 'deduct' ? '-' : '+'}₹{tx.amount}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
      </div>
    </div>
  );
};

export default DinerDashboard;
