
export enum Goal {
  LOSS = 'Weight Loss',
  GAIN = 'Weight Gain',
  MAINTAIN = 'Maintain Weight'
}

export enum ActivityLevel {
  SEDENTARY = 'Sedentary',
  LIGHT = 'Lightly Active',
  MODERATE = 'Moderately Active',
  VERY = 'Very Active'
}

export interface UserProfile {
  name: string;
  weight: number; // in kg
  height: number; // in cm
  age: number;
  gender: 'male' | 'female' | 'other';
  goal: Goal;
  activityLevel: ActivityLevel;
  dailyCalorieTarget: number;
}

export interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  timestamp: number;
  quantityDescription: string;
}

export interface MealSuggestion {
  time: string;
  dish: string;
  portion: string;
  calories: number;
  benefits: string;
  imageUrl?: string;
}

export interface HealthTip {
  title: string;
  description: string;
  category: 'portion' | 'nutrition' | 'habit';
}
