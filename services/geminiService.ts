import { GoogleGenAI, Type } from "@google/genai";
import { Tone, Audience, PostGenerationParams, CommentGenerationParams, CommentStance } from '../types';

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLinkedInPost = async (params: PostGenerationParams): Promise<string> => {
  const ai = getAI();
  
  const prompt = `
    Act as a world-class LinkedIn ghostwriter who specializes in viral, high-engagement content.
    
    Topic: ${params.topic}
    Target Audience: ${params.audience}
    Tone: ${params.tone}
    Key Points to Cover:
    ${params.keyPoints.map(p => `- ${p}`).join('\n')}

    Instructions:
    1. Create a compelling hook (first line) that grabs attention immediately.
    2. Use line breaks frequently to make the text scannable (very important for LinkedIn).
    3. Include a Call to Action (CTA) at the end.
    4. Add 3-5 relevant hashtags.
    5. Do not add a preamble like "Here is your post". Just give me the post content directly.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
        systemInstruction: "You are a top-tier LinkedIn influencer copywriter. You understand the algorithm: hooks, white space, and engagement.",
      }
    });

    return response.text || "Failed to generate post. Please try again.";
  } catch (error) {
    console.error("Error generating post:", error);
    throw new Error("Failed to generate post due to an API error.");
  }
};

export const generateLinkedInComments = async (params: CommentGenerationParams): Promise<string[]> => {
  const ai = getAI();

  const prompt = `
    I need to leave a comment on this LinkedIn post:
    "${params.postContent}"

    My desired stance is: ${params.stance}

    Instructions:
    1. Generate 4 distinct options for comments I could leave.
    2. Keep them professional but human (not robotic).
    3. Vary the length: one short, two medium, one slightly longer with deep insight.
    4. Return the result as a JSON array of strings.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as string[];
  } catch (error) {
    console.error("Error generating comments:", error);
    throw new Error("Failed to generate comments.");
  }
};
