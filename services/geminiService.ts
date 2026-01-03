import { GoogleGenAI, Type } from "@google/genai";
import { Recipe, MealPlan, ShoppingListCategory } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING, description: "A unique ID for the recipe, like a UUID." },
    title: { type: Type.STRING },
    description: { type: Type.STRING },
    prepTime: { type: Type.STRING },
    cookTime: { type: Type.STRING },
    servings: { type: Type.STRING },
    ingredients: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          quantity: { type: Type.STRING },
        },
        required: ["name", "quantity"],
      },
    },
    instructions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    nutritionalInfo: {
      type: Type.OBJECT,
      properties: {
        calories: { type: Type.STRING },
        protein: { type: Type.STRING },
        carbs: { type: Type.STRING },
        fat: { type: Type.STRING },
      },
      required: ["calories", "protein", "carbs", "fat"],
    },
  },
  required: ["id", "title", "description", "prepTime", "cookTime", "servings", "ingredients", "instructions", "nutritionalInfo"],
};

export const findRecipesByQuery = async (query: string): Promise<Recipe[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Find 5 recipes based on the following query: "${query}". Ensure each recipe is distinct.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recipes: {
              type: Type.ARRAY,
              items: recipeSchema,
            },
          },
        },
      },
    });

    // Fix: Add a check for an empty response text to prevent crash on .trim()
    const text = response.text;
    if (!text) {
      console.warn("Received empty text response from Gemini API for recipes.");
      return [];
    }
    const jsonText = text.trim();
    const parsed = JSON.parse(jsonText);
    return parsed.recipes || [];
  } catch (error) {
    console.error("Error fetching recipes from Gemini API:", error);
    throw new Error("Failed to fetch recipes. Please check your query and try again.");
  }
};

const shoppingListSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            category: { type: Type.STRING, description: "Grocery store category, e.g., 'Produce', 'Dairy & Eggs', 'Meat & Seafood', 'Pantry', 'Bakery'." },
            items: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        quantity: { type: Type.STRING },
                    },
                    required: ["name", "quantity"],
                },
            },
        },
        required: ["category", "items"],
    },
};

export const generateShoppingListFromPlan = async (plan: MealPlan): Promise<ShoppingListCategory[]> => {
    const recipesInPlan: Recipe[] = [];
    Object.values(plan).forEach(day => {
        Object.values(day).forEach(meal => {
            if (meal) {
                recipesInPlan.push(meal);
            }
        });
    });

    if (recipesInPlan.length === 0) {
        return [];
    }
    
    const prompt = `Based on the following JSON list of recipes, generate a consolidated shopping list. Combine quantities of the same ingredient (e.g., 1 cup flour + 2 cups flour = 3 cups flour) and group the items by common grocery store categories. Here are the recipes: ${JSON.stringify(recipesInPlan)}`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: shoppingListSchema,
            },
        });

        // Fix: Add a check for an empty response text to prevent crash on .trim()
        const text = response.text;
        if (!text) {
          console.warn("Received empty text response from Gemini API for shopping list.");
          return [];
        }
        const jsonText = text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Error generating shopping list:", error);
        throw new Error("Failed to generate shopping list.");
    }
};
