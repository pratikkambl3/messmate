import { User, Meal, Transaction } from "./types";

export let MEAL_CONFIG: Meal = {
  dailyCost: 70,
  lunchCost: 40,
  dinnerCost: 40,
  description: "Includes dal, rice, 2 rotis, one seasonal vegetable, and salad.",
  updatedAt: new Date().toISOString(),
};

export let MOCK_USERS: User[] = [
  {
    uid: 'admin01',
    role: 'admin',
    name: 'Mr. Sharma',
    email: 'admin@messmate.com',
    password: 'password123',
    photoUrl: `https://i.pravatar.cc/150?u=admin01`,
    balance: 0,
    attendance: [],
    mealsPerDay: 0,
    createdAt: new Date('2023-01-01').toISOString(),
  }
];

export let MOCK_TRANSACTIONS: Transaction[] = [];

// Helper to update mock data
export const setMockUsers = (users: User[]) => {
    MOCK_USERS = users;
}
export const addMockTransaction = (transaction: Transaction) => {
    MOCK_TRANSACTIONS.unshift(transaction);
}
export const setMealConfig = (config: Meal) => {
    MEAL_CONFIG = config;
}


// Fix: Add missing constants for meal planner feature
export const Weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner'];