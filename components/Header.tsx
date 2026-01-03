
import React from 'react';
import { View } from '../types';
import { SearchIcon, CalendarIcon, ShoppingCartIcon } from './icons';

interface HeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const NavButton: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
  const activeClasses = 'bg-orange-500 text-white';
  const inactiveClasses = 'bg-white text-gray-600 hover:bg-orange-100 hover:text-orange-600';
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 shadow-sm ${isActive ? activeClasses : inactiveClasses}`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="https://picsum.photos/40/40" alt="logo" className="rounded-full" />
          <h1 className="text-xl md:text-2xl font-bold text-orange-600">Gemini Meals</h1>
        </div>
        <nav className="flex items-center space-x-2 sm:space-x-4">
          <NavButton 
            label="Search" 
            icon={<SearchIcon className="w-5 h-5"/>}
            isActive={currentView === View.SEARCH} 
            onClick={() => setCurrentView(View.SEARCH)} 
          />
          <NavButton 
            label="Planner" 
            icon={<CalendarIcon className="w-5 h-5" />}
            isActive={currentView === View.PLANNER} 
            onClick={() => setCurrentView(View.PLANNER)} 
          />
          <NavButton 
            label="List" 
            icon={<ShoppingCartIcon className="w-5 h-5" />}
            isActive={currentView === View.SHOPPING_LIST} 
            onClick={() => setCurrentView(View.SHOPPING_LIST)} 
          />
        </nav>
      </div>
    </header>
  );
};

export default Header;
