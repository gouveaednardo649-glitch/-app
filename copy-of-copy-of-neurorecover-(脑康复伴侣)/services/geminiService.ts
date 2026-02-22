import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, RehabTask } from "../types";
import { EXERCISE_LIBRARY } from "./rehabLibrary";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRehabPlan = async (user: UserProfile): Promise<RehabTask[]> => {
  const modelId = "gemini-3-flash-preview";
  
  // We provide the library metadata to the LLM so it can choose intelligent matches
  const libraryMetadata = EXERCISE_LIBRARY.map(t => ({
    id: t.id,
    title: t.title,
    difficulty: t.difficulty,
    category: t.category
  }));

  const prompt = `
    You are a professional stroke rehabilitation therapist.
    User Profile:
    - Condition: ${user.conditionType}
    - Age: ${user.age}
    - Affected Side: ${user.affectedSide}
    - Mobility: ${user.mobilityLevel}

    Available Exercise Library:
    ${JSON.stringify(libraryMetadata)}

    Task:
    Select 5 most appropriate exercises from the library for this specific user's daily rehabilitation plan.
    - If the user has ${user.affectedSide} side impairment, prioritize exercises that help that side or utilize the healthy side to assist (like Bobath).
    - If mobility is '${user.mobilityLevel}', ensure safety (e.g., bedridden patients should do in-bed exercises, independent can do standing).
    - Mix Physical (PT), Speech (ST), and Cognitive tasks if appropriate.
    
    Returns a JSON array where each object contains:
    - "id": The exact id from the library.
    - "customizedDescription": A slightly modified version of the standard description to make it personal (e.g., mention "use your left hand" if affected side is left).
    - "durationMinutes": Recommended duration (5-15 mins).
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              customizedDescription: { type: Type.STRING },
              durationMinutes: { type: Type.INTEGER }
            },
            required: ["id", "customizedDescription", "durationMinutes"]
          }
        }
      }
    });

    const generatedSelection = JSON.parse(response.text || "[]");
    
    // Merge the AI selection with the static library data (videos, images, etc.)
    const personalizedPlan: RehabTask[] = generatedSelection.map((item: any) => {
      const originalTask = EXERCISE_LIBRARY.find(t => t.id === item.id);
      if (!originalTask) return null;
      
      return {
        ...originalTask,
        description: item.customizedDescription || originalTask.description,
        durationMinutes: item.durationMinutes || 10,
        isCompleted: false
      };
    }).filter((t: any) => t !== null);

    // If AI fails to return 5, fallback to first 3 simple ones
    if (personalizedPlan.length === 0) {
      return EXERCISE_LIBRARY.slice(0, 3).map(t => ({...t, durationMinutes: 10, isCompleted: false}));
    }

    return personalizedPlan;

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback: Return a safe default set from library
    return EXERCISE_LIBRARY.slice(0, 4).map(t => ({...t, durationMinutes: 10, isCompleted: false}));
  }
};

export const generateEncouragement = async (completedCount: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Write a very short, warm, encouraging message in Chinese for a stroke patient who just completed ${completedCount} rehab exercises today. Max 20 words.`,
    });
    return response.text || "做得好！继续加油！";
  } catch (e) {
    return "太棒了！每一步都是进步。";
  }
};