
import React from 'react';
import { MealPlan, Recipe } from '../types';
import { Weekdays, MEAL_TYPES } from '../constants';
import { TrashIcon, PlusIcon } from './icons';

interface PlannerViewProps {
  mealPlan: MealPlan;
  removeRecipeFromPlan: (day: string, meal: string) => void;
  onGenerateShoppingList: () => void;
  isGeneratingList: boolean;
}

const MealSlot: React.FC<{
  recipe: Recipe | null;
  onRemove: () => void;
}> = ({ recipe, onRemove }) => {
  if (!recipe) {
    return (
      <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg h-full flex items-center justify-center p-2">
        <PlusIcon className="w-8 h-8 text-gray-400" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md h-full flex flex-col group relative">
      <img src={`https://picsum.photos/seed/${recipe.id}/200/100`} alt={recipe.title} className="w-full h-20 object-cover rounded-t-lg" />
      <div className="p-2 flex-grow">
        <p className="font-semibold text-sm text-gray-800 line-clamp-2">{recipe.title}</p>
      </div>
      <button 
        onClick={onRemove}
        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Remove recipe"
      >
        <TrashIcon className="w-4 h-4" />
      </button>
    </div>
  );
};

const PlannerView: React.FC<PlannerViewProps> = ({ mealPlan, removeRecipeFromPlan, onGenerateShoppingList, isGeneratingList }) => {
  return (
    <div className="space-y-8">
       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Your Weekly Meal Plan</h2>
          <p className="text-lg text-gray-500">Organize your meals for the week ahead.</p>
        </div>
        <button
          onClick={onGenerateShoppingList}
          disabled={isGeneratingList}
          className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:bg-green-300 w-full sm:w-auto flex items-center justify-center gap-2"
        >
          {isGeneratingList ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            "Generate Shopping List"
          )}
        </button>
      </div>

      <div className="overflow-x-auto">
        <div className="grid grid-cols-1 md:grid-cols-[100px_repeat(7,minmax(150px,1fr))] gap-1 min-w-[800px] md:min-w-full">
          {/* Header row */}
          <div className="hidden md:block"></div>
          {Weekdays.map(day => (
            <div key={day} className="text-center font-bold text-lg p-2 bg-orange-100 rounded-t-lg text-orange-800">{day}</div>
          ))}

          {/* Meal type rows */}
          {MEAL_TYPES.map(meal => (
            <React.Fragment key={meal}>
              <div className="hidden md:flex items-center justify-center font-bold text-orange-800 bg-orange-100 rounded-l-lg">{meal}</div>
              {Weekdays.map(day => (
                <div key={`${day}-${meal}`} className="p-2 bg-gray-100 md:bg-transparent border-b md:border-none">
                  {/* Mobile header */}
                  <div className="md:hidden font-bold text-center text-orange-800 bg-orange-100 p-1 mb-2 rounded-md">{day} - {meal}</div>
                  <MealSlot 
                    recipe={mealPlan[day]?.[meal] || null} 
                    onRemove={() => removeRecipeFromPlan(day, meal)}
                  />
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlannerView;
