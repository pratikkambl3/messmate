
import React, { useState } from 'react';
import { ShoppingListCategory, ShoppingListItem } from '../types';

interface ShoppingListViewProps {
  shoppingList: ShoppingListCategory[];
  error: string | null;
  isLoading: boolean;
}

const ShoppingItem: React.FC<{ item: ShoppingListItem }> = ({ item }) => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <li className="flex items-center gap-3">
      <input
        type="checkbox"
        id={`item-${item.name}`}
        checked={isChecked}
        onChange={() => setIsChecked(!isChecked)}
        className="h-5 w-5 rounded border-gray-300 text-green-600 focus:ring-green-500 cursor-pointer"
      />
      <label
        htmlFor={`item-${item.name}`}
        className={`flex-grow cursor-pointer transition-colors ${isChecked ? 'text-gray-400 line-through' : 'text-gray-700'}`}
      >
        <span className="font-medium">{item.name}</span>
        <span className="text-gray-500"> - {item.quantity}</span>
      </label>
    </li>
  );
};

const ShoppingListView: React.FC<ShoppingListViewProps> = ({ shoppingList, error, isLoading }) => {
  
  if (isLoading) {
     return (
        <div className="flex justify-center items-center p-8">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-500"></div>
        </div>
    );
  }
  
  if (error) {
    return <p className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</p>;
  }

  if (shoppingList.length === 0) {
    return (
      <div className="text-center py-16">
        <img src="https://picsum.photos/seed/cart/400/250" alt="Empty shopping cart" className="mx-auto rounded-lg shadow-md mb-4"/>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Shopping List is Empty</h2>
        <p className="text-lg text-gray-500">Add some recipes to your planner to generate a list.</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800">Your Shopping List</h2>
        <p className="text-lg text-gray-500">Generated from your weekly meal plan.</p>
      </div>

      <div className="space-y-6">
        {shoppingList.map((category) => (
          <div key={category.category} className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-2xl font-bold text-green-700 mb-4 border-b-2 border-green-200 pb-2">{category.category}</h3>
            <ul className="space-y-3">
              {category.items.map((item, index) => (
                <ShoppingItem key={`${item.name}-${index}`} item={item} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShoppingListView;
