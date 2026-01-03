
import React, { useState } from 'react';
import { Recipe } from '../types';
import { ClockIcon, FireIcon, UserGroupIcon, PlusIcon } from './icons';
import RecipeModal from './RecipeModal';
import AddToPlanModal from './AddToPlanModal';

interface RecipeCardProps {
  recipe: Recipe;
  addRecipeToPlan: (recipe: Recipe, day: string, meal: string) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, addRecipeToPlan }) => {
  const [isRecipeModalOpen, setRecipeModalOpen] = useState(false);
  const [isPlanModalOpen, setPlanModalOpen] = useState(false);

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group flex flex-col">
        <div className="relative">
          <img className="h-48 w-full object-cover" src={`https://picsum.photos/seed/${recipe.id}/400/300`} alt={recipe.title} />
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
          <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
            <FireIcon className="text-red-500" />
            <span>{recipe.nutritionalInfo.calories}</span>
          </div>
        </div>
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-gray-900 truncate mb-2 group-hover:text-orange-600 transition-colors">{recipe.title}</h3>
          <p className="text-gray-600 text-sm flex-grow mb-4 line-clamp-2">{recipe.description}</p>
          
          <div className="flex justify-between text-sm text-gray-500 border-t pt-4">
            <div className="flex items-center gap-1.5">
              <ClockIcon />
              <span>{recipe.prepTime}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <FireIcon />
              <span>{recipe.cookTime}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <UserGroupIcon />
              <span>{recipe.servings}</span>
            </div>
          </div>
        </div>
        <div className="p-4 bg-gray-50 border-t flex gap-2">
            <button 
              onClick={() => setRecipeModalOpen(true)}
              className="w-full text-center bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              View Recipe
            </button>
            <button 
              onClick={() => setPlanModalOpen(true)}
              className="w-full flex justify-center items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
            >
              <PlusIcon className="w-5 h-5" />
              Add to Plan
            </button>
        </div>
      </div>
      {isRecipeModalOpen && <RecipeModal recipe={recipe} onClose={() => setRecipeModalOpen(false)} />}
      {isPlanModalOpen && <AddToPlanModal recipe={recipe} onClose={() => setPlanModalOpen(false)} onAddToPlan={addRecipeToPlan} />}
    </>
  );
};

export default RecipeCard;
