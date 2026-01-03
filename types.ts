export type Role = 'admin' | 'diner';

export interface User {
  uid: string;
  role: Role;
  name: string;
  phone?: string;
  email?: string;
  password?: string; // Added for diner authentication
  photoUrl: string;
  balance: number;
  attendance: string[]; // Array of ISO date strings for meals
  mealsPerDay: number;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'deduct' | 'refill';
  amount: number;
  date: string; // ISO date string
  mealType?: 'Lunch' | 'Dinner';
}

export interface Meal {
  dailyCost: number;
  lunchCost: number;
  dinnerCost: number;
  description: string;
  updatedAt: string;
}

// Fix: Add missing type definitions for the meal planner feature
export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  ingredients: { name: string; quantity: string }[];
  instructions: string[];
  nutritionalInfo: {
    calories: string;
    protein: string;
    carbs: string;
    fat: string;
  };
}

export interface ShoppingListItem {
    name: string;
    quantity: string;
}

export interface ShoppingListCategory {
    category: string;
    items: ShoppingListItem[];
}

export type MealPlan = {
  [day: string]: {
    [meal: string]: Recipe | null;
  };
};

export enum View {
  SEARCH = 'SEARCH',
  PLANNER = 'PLANNER',
  SHOPPING_LIST = 'SHOPPING_LIST',
}