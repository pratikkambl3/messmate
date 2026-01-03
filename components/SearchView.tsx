
import React, { useState, useCallback } from 'react';
import { Recipe } from '../types';
import { findRecipesByQuery } from '../services/geminiService';
import RecipeCard from './RecipeCard';
import { SearchIcon } from './icons';

interface SearchViewProps {
  recipes: Recipe[];
  setRecipes: (recipes: Recipe[]) => void;
  addRecipeToPlan: (recipe: Recipe, day: string, meal: string) => void;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500"></div>
    </div>
);

const SearchView: React.FC<SearchViewProps> = ({ recipes, setRecipes, addRecipeToPlan }) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (e?: React.FormEvent) => {
    if(e) e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const results = await findRecipesByQuery(query);
      setRecipes(results);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [query, setRecipes]);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Find Your Next Meal</h2>
        <p className="text-lg text-gray-500">Search for recipes by ingredient, dish, or cuisine.</p>
      </div>

      <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., 'chicken stir-fry' or 'avocado, tomato'"
          className="w-full px-5 py-3 text-lg border-2 border-gray-300 rounded-full focus:ring-orange-500 focus:border-orange-500 transition-colors"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors disabled:bg-orange-300 flex items-center gap-2"
          disabled={isLoading}
        >
          <SearchIcon />
          <span className="hidden md:inline">Search</span>
        </button>
      </form>

      {isLoading && <LoadingSpinner />}
      
      {error && <p className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</p>}

      {!isLoading && !error && recipes.length === 0 && (
          <div className="text-center py-16">
            <img src="https://picsum.photos/400/250?grayscale" alt="Empty plate" className="mx-auto rounded-lg shadow-md mb-4"/>
            <p className="text-gray-500 text-xl">Your recipe book is empty. Start searching!</p>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map((recipe, index) => (
          <RecipeCard key={recipe.id || index} recipe={recipe} addRecipeToPlan={addRecipeToPlan} />
        ))}
      </div>
    </div>
  );
};

export default SearchView;
