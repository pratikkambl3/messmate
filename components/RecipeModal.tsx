
import React from 'react';
import { Recipe } from '../types';
import { CloseIcon, ClockIcon, FireIcon, UserGroupIcon } from './icons';

interface RecipeModalProps {
  recipe: Recipe;
  onClose: () => void;
}

const RecipeModal: React.FC<RecipeModalProps> = ({ recipe, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col animate-fade-in-up">
        <div className="p-4 sm:p-6 border-b flex justify-between items-center sticky top-0 bg-white rounded-t-2xl">
          <h2 className="text-2xl font-bold text-gray-800">{recipe.title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition-colors">
            <CloseIcon />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 space-y-6">
          <p className="text-gray-600">{recipe.description}</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center bg-orange-50 p-4 rounded-lg">
            <div>
              <p className="font-semibold text-orange-700">Prep Time</p>
              <p className="text-gray-700">{recipe.prepTime}</p>
            </div>
            <div>
              <p className="font-semibold text-orange-700">Cook Time</p>
              <p className="text-gray-700">{recipe.cookTime}</p>
            </div>
            <div>
              <p className="font-semibold text-orange-700">Servings</p>
              <p className="text-gray-700">{recipe.servings}</p>
            </div>
             <div>
              <p className="font-semibold text-orange-700">Calories</p>
              <p className="text-gray-700">{recipe.nutritionalInfo.calories}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 border-b-2 border-orange-200 pb-2">Ingredients</h3>
              <ul className="space-y-2 list-disc list-inside text-gray-700">
                {recipe.ingredients.map((ing, index) => (
                  <li key={index}>
                    <span className="font-medium">{ing.quantity}</span> {ing.name}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 border-b-2 border-orange-200 pb-2">Instructions</h3>
              <ol className="space-y-3 text-gray-700">
                {recipe.instructions.map((step, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="flex-shrink-0 bg-orange-500 text-white rounded-full h-6 w-6 text-sm font-bold flex items-center justify-center">{index + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;
