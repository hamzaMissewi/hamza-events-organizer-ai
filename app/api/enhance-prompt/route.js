import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(request) {
  try {
    const { prompt } = await request.json();

    if (!prompt || prompt.trim().length === 0) {
      return Response.json({ error: "Prompt is required" }, { status: 400 });
    }

    // const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const enhancePrompt = `
    You are an expert event planner and AI assistant. Your task is to enhance the user's event description to make it more detailed, specific, and appealing for AI event generation.

    User's original prompt: "${prompt}"

    Please enhance this prompt by:
    1. Adding specific details about target audience
    2. Including potential activities or agenda items
    3. Suggesting venue types or locations
    4. Adding timing and duration suggestions
    5. Including special features or unique selling points
    6. Making it more descriptive and engaging

    Keep the enhanced prompt concise but comprehensive (2-4 sentences max). Focus on details that would help create a better event.

    Return only the enhanced prompt without any additional text or explanations.
    `;

    const result = await model.generateContent(enhancePrompt);
    const response = await result.response;
    const enhancedPrompt = response.text().trim();

    // Clean up the response
    const cleanedPrompt = enhancedPrompt
      .replace(/^["']|["']$/g, "") // Remove surrounding quotes
      .replace(/\n+/g, " ") // Replace multiple newlines with space
      .trim();

    return Response.json({
      enhancedPrompt: cleanedPrompt,
      originalPrompt: prompt,
    });
  } catch (error) {
    console.error("Error enhancing prompt:", error);

    return Response.json(
      { error: "Failed to enhance prompt. Please try again." },
      { status: 500 }
    );
  }
}
