import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { BlogIdea } from '../types';

/**
 * Generates blog post ideas using the Gemini API based on the provided business type.
 * @param businessType The type of business for which to generate blog ideas.
 * @returns A promise that resolves to an array of BlogIdea objects.
 * @throws Error if the API call fails or returns an invalid response.
 */
export const generateBlogIdeas = async (businessType: string): Promise<BlogIdea[]> => {
  // CRITICAL: Create a new instance for each API call to ensure the latest API key from process.env is used.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const prompt = `You are a helpful content strategist. Generate 3 distinct blog post ideas for a business that specializes in **${businessType}**. For each idea, provide a compelling title, a brief description of the topic, and 3-5 relevant keywords. Format the output as a JSON array of objects, where each object has 'title', 'description', and 'keywords' (an array of strings).`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', // Using 'gemini-3-pro-preview' for advanced reasoning and structured output
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: 'The title of the blog post idea.',
              },
              description: {
                type: Type.STRING,
                description: 'A brief description of the blog post topic.',
              },
              keywords: {
                type: Type.ARRAY,
                items: {
                  type: Type.STRING,
                },
                description: '3-5 relevant keywords for the blog post.',
              },
            },
            propertyOrdering: ["title", "description", "keywords"],
          },
        },
      },
    });

    const jsonStr = response.text?.trim();

    if (!jsonStr) {
      throw new Error("No content generated or empty JSON response from the API.");
    }

    // Attempt to parse the JSON string into an array of BlogIdea
    const ideas: BlogIdea[] = JSON.parse(jsonStr);

    // Basic validation to ensure the parsed data matches the expected structure
    if (!Array.isArray(ideas) || !ideas.every(
      (item) =>
        typeof item.title === 'string' &&
        typeof item.description === 'string' &&
        Array.isArray(item.keywords) &&
        item.keywords.every((kw) => typeof kw === 'string')
    )) {
      throw new Error("Generated content does not match the expected BlogIdea array format.");
    }

    return ideas;

  } catch (error) {
    console.error("Error generating blog ideas:", error);
    throw new Error(`Failed to generate blog ideas: ${error instanceof Error ? error.message : String(error)}`);
  }
};
