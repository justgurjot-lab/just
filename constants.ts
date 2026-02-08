
import { Goal, ActivityLevel, UserProfile } from './types';

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: 'Guest',
  weight: 70,
  height: 170,
  age: 25,
  gender: 'male',
  goal: Goal.MAINTAIN,
  activityLevel: ActivityLevel.MODERATE,
  dailyCalorieTarget: 2200,
};

export const INDIAN_MEAL_TYPES = ['Breakfast', 'Lunch', 'Evening Snack', 'Dinner'];

export const COLORS = {
  primary: '#f97316', // Orange/Saffron
  secondary: '#16a34a', // Green
  accent: '#fbbf24', // Yellow
  background: '#fcfaf7',
  card: '#ffffff'
};
