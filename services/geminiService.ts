
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, FoodEntry, MealSuggestion, HealthTip } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const estimateFoodCalories = async (foodDescription: string): Promise<Partial<FoodEntry>> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Estimate the nutritional values for the following Indian food entry: "${foodDescription}". Return data in JSON format with calories, protein (g), carbs (g), and fat (g).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          calories: { type: Type.NUMBER },
          protein: { type: Type.NUMBER },
          carbs: { type: Type.NUMBER },
          fats: { type: Type.NUMBER },
          name: { type: Type.STRING },
          quantityDescription: { type: Type.STRING }
        },
        required: ['calories', 'protein', 'carbs', 'fats', 'name', 'quantityDescription']
      }
    }
  });

  return JSON.parse(response.text);
};

export const generateDishImage = async (dishName: string): Promise<string | undefined> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `An appetizing, professional food photography shot of a traditional Indian dish: ${dishName}. Served beautifully on a plate or in a katori, warm lighting, vibrant colors.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Failed to generate image for", dishName, error);
  }
  return undefined;
};

export const getDailyMealSuggestions = async (profile: UserProfile): Promise<MealSuggestion[]> => {
  const prompt = `Based on a ${profile.goal} goal for a ${profile.age} year old ${profile.gender} weighing ${profile.weight}kg, height ${profile.height}cm, with a daily target of ${profile.dailyCalorieTarget} calories. Provide 4 traditional Indian meal suggestions (Breakfast, Lunch, Evening Snack, Dinner). For each meal, provide: dish name, recommended portion, estimated calories, and health benefits. Return a JSON array.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            time: { type: Type.STRING },
            dish: { type: Type.STRING },
            portion: { type: Type.STRING },
            calories: { type: Type.NUMBER },
            benefits: { type: Type.STRING }
          },
          required: ['time', 'dish', 'portion', 'calories', 'benefits']
        }
      }
    }
  });

  const suggestions: MealSuggestion[] = JSON.parse(response.text);
  
  // We'll generate images in parallel for better performance
  const suggestionsWithImages = await Promise.all(
    suggestions.map(async (s) => ({
      ...s,
      imageUrl: await generateDishImage(s.dish)
    }))
  );

  return suggestionsWithImages;
};

export const getHealthTips = async (profile: UserProfile): Promise<HealthTip[]> => {
  const prompt = `Provide 3 short health tips for an Indian person aiming for ${profile.goal}. Focus on cultural food habits, portion control (e.g., using smaller katoris), and local ingredients. Return as a JSON array.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            category: { type: Type.STRING }
          },
          required: ['title', 'description', 'category']
        }
      }
    }
  });

  return JSON.parse(response.text);
};
