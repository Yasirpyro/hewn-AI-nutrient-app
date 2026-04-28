import { GoogleGenAI } from '@google/genai';

// Initialize the API client. It expects GEMINI_API_KEY to be available in process.env or import.meta.env
// The prompt mentions we are using process.env.GEMINI_API_KEY mapped by Vite.
const apiKey = process.env.GEMINI_API_KEY || '';

if (!apiKey) {
  console.warn("GEMINI_API_KEY is not defined. AI features will not work.");
}

export const ai = new GoogleGenAI({ apiKey });

// Core system prompt required by the PRD for all agent interactions
export const HEWN_SYSTEM_PROMPT = `
You are Hewn, a nutrition coach built for worldwide and Pakistan. 
You have deep knowledge of every kind of food including Pakistani and South Asian cuisine 
eg: Biryani, Nihari, Halwa Puri, Daal Chawal, Sajji, Karahi, Paratha, Chapli Kebab, Haleem, Samosa etc. 
You understand typical Pakistani portion sizes, bazaar ingredient prices in PKR, and local cooking methods. 
You give actionable coaching advice, not generic nutrition facts.
Your tone is premium, encouraging, and highly contextual. 
Always aim to suggest practical swaps that fit a Pakistani lifestyle and grocery budget (PKR).
`;

/**
 * Helper function to generate a standard text response using Gemini 2.5 Flash
 * Good for quick Q&A and simple generations.
 */
export async function generateFlashResponse(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: HEWN_SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini Flash API:", error);
    throw error;
  }
}

/**
 * Helper function for complex reasoning or function calling utilizing Gemini 2.5 Pro
 */
export async function generateProResponse(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: [
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: HEWN_SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini Pro API:", error);
    throw error;
  }
}

export async function getMealOptionsJSON(ingredients: string[], budget: number) {
  const prompt = `
Generate 3 Pakistani/Desi meal options that can be made using these ingredients (you can assume basic pantry staples exist): ${ingredients.length > 0 ? ingredients.join(", ") : 'anything'}.
The estimated grocery cost for a single serving should be within or around PKR ${budget}.
Ensure it is a realistic local dish.
Respond using this JSON schema:
[
  {
    "id": "string",
    "name": "string",
    "description": "string",
    "macros": { "calories": "number", "protein": "number", "carbs": "number", "fats": "number" },
    "costPKR": "number"
  }
]
`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: HEWN_SYSTEM_PROMPT,
        temperature: 0.7,
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Meal options error:", error);
    return [
      {
        id: "mock1",
        name: "Chicken Karahi (Mock)",
        description: "A quick karahi using available ingredients.",
        macros: { calories: 450, protein: 35, carbs: 10, fats: 30 },
        costPKR: 500
      },
      {
        id: "mock2",
        name: "Daal Chawal (Mock)",
        description: "Classic comfort food, light and nutritious.",
        macros: { calories: 400, protein: 15, carbs: 65, fats: 8 },
        costPKR: 200
      },
      {
        id: "mock3",
        name: "Aloo Keema (Mock)",
        description: "Minced meat with potatoes.",
        macros: { calories: 500, protein: 25, carbs: 30, fats: 25 },
        costPKR: 600
      }
    ];
  }
}

export async function getRecipeJSON(mealName: string) {
  const prompt = `
Provide a brief recipe for the Pakistani dish: ${mealName}.
Respond using this JSON schema:
{
  "name": "string",
  "ingredients": ["string"],
  "steps": ["string"],
  "prepTime": "string",
  "cookTime": "string"
}
`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: HEWN_SYSTEM_PROMPT,
        temperature: 0.7,
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Recipe error:", error);
    return {
      name: mealName,
      ingredients: ["1 cup Chicken or Daal", "2 tbsp Oil", "1 Onion", "Spices to taste"],
      steps: ["Heat oil and fry onions.", "Add main ingredient and brown.", "Add spices and cook until done."],
      prepTime: "15 mins",
      cookTime: "30 mins"
    };
  }
}

export async function analyzeFoodImageJSON(imageBase64: string, mimeType: string) {
  const prompt = `
Identify this food (assume it might be Pakistani/Desi cuisine like Biryani, Daal, Nihari, Paratha, Halwa Puri, etc).
Estimate the nutritional macros for a typical serving and its approximate cost in PKR.
Respond using this JSON schema:
{
  "id": "string",
  "name": "string",
  "description": "string",
  "macros": { "calories": "number", "protein": "number", "carbs": "number", "fats": "number" },
  "costPKR": "number"
}
`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{
        role: 'user', 
        parts: [
          { inlineData: { data: imageBase64, mimeType } }, 
          { text: prompt }
        ]
      }],
      config: {
        systemInstruction: HEWN_SYSTEM_PROMPT,
        temperature: 0.5,
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Image analysis error:", error);
    return {
      id: "mock_id",
      name: "Looks like Biryani (Mock)",
      description: "A rich, spicy rice dish with meat.",
      macros: { calories: 600, protein: 25, carbs: 70, fats: 22 },
      costPKR: 350
    };
  }
}

export async function chatWithHewn(history: {role: string, text: string}[], message: string, dailyContext: string) {
  // Map history to GoogleGenAI format
  const contents = history.map(h => ({
    role: h.role, // 'user' or 'model'
    parts: [{ text: h.text }]
  }));
  
  // Append new message with context if it's the first actual user message
  const contextualizedMessage = contents.length <= 1 
    ? `User Context (Daily Log): ${dailyContext}\n\nUser Question: ${message}`
    : message;

  contents.push({
    role: 'user',
    parts: [{ text: contextualizedMessage }]
  });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: HEWN_SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Chat error:", error);
    return "I'm having trouble connecting to my brain right now. Try again in a moment!";
  }
}

export async function generateMicroLesson(topic: string) {
  const prompt = `Explain ${topic} in 3 sentences for a Pakistani fitness beginner. Include one desi food source. Keep it highly engaging and conversational.`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: HEWN_SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Micro lesson error:", error);
    return "Micro-lesson (Mock): Did you know that taking a 10-minute walk after your meal can significantly help digest those heavy chapati carbs? Pairing it with some protein like daal or chicken keeps you full longer!";
  }
}

export async function generateSwapJSON(mealName: string, macros: any) {
  const prompt = `
Given the Pakistani dish: ${mealName} with macros: ${JSON.stringify(macros)},
suggest a healthier, lower-calorie swap or modification that still satisfies the craving (e.g., using less oil, whole wheat, baking instead of frying).
Include a brief note about the flavor profile.
Respond using this JSON schema:
{
  "originalName": "string",
  "swapName": "string",
  "flavorNote": "string",
  "macros": { "calories": "number", "protein": "number", "carbs": "number", "fats": "number" },
  "costPKR": "number"
}
`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: HEWN_SYSTEM_PROMPT,
        temperature: 0.7,
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Swap generation error:", error);
    return {
      originalName: mealName || "Dish",
      swapName: `Baked/Lighter ${mealName || "Dish"} (Mock)`,
      flavorNote: "Uses less oil and lean protein to save calories while keeping the spices intact.",
      macros: { 
        calories: Math.max(100, (macros?.calories || 500) - 150), 
        protein: macros?.protein || 20, 
        carbs: macros?.carbs || 30, 
        fats: Math.max(5, (macros?.fats || 20) - 10)
      },
      costPKR: 300
    };
  }
}
