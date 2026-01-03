
import React, { useState } from 'react';
import { Recipe } from '../types';
import { Weekdays, MEAL_TYPES } from '../constants';
import { CloseIcon } from './icons';

interface AddToPlanModalProps {
  recipe: Recipe;
  onClose: () => void;
  onAddToPlan: (recipe: Recipe, day: string, meal: string) => void;
}

const AddToPlanModal: React.FC<AddToPlanModalProps> = ({ recipe, onClose, onAddToPlan }) => {
  const [selectedDay, setSelectedDay] = useState(Weekdays[0]);
  const [selectedMeal, setSelectedMeal] = useState(MEAL_TYPES[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToPlan(recipe, selectedDay, selectedMeal);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-fade-in-up">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">Add to Meal Plan</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition-colors">
            <CloseIcon />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-gray-600">Add <span className="font-semibold text-orange-600">{recipe.title}</span> to your weekly plan.</p>
          
          <div>
            <label htmlFor="day-select" className="block text-sm font-medium text-gray-700 mb-1">Day</label>
            <select
              id="day-select"
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500"
            >
              {Weekdays.map(day => <option key={day} value={day}>{day}</option>)}
            </select>
          </div>
          
          <div>
            <label htmlFor="meal-select" className="block text-sm font-medium text-gray-700 mb-1">Meal</label>
            <select
              id="meal-select"
              value={selectedMeal}
              onChange={(e) => setSelectedMeal(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500"
            >
              {MEAL_TYPES.map(meal => <option key={meal} value={meal}>{meal}</option>)}
            </select>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors"
            >
              Add to Plan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddToPlanModal;
