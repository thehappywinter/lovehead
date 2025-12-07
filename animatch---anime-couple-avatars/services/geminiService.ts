import { GoogleGenAI } from "@google/genai";
import { AvatarStyle, CoupleType } from "../types";

// Ensure API key is available
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key-to-prevent-crash' });

const MODEL_NAME = 'gemini-2.5-flash-image';

interface GenerateOptions {
  prompt: string;
  style: AvatarStyle;
  coupleType: CoupleType;
}

/**
 * Generates a single avatar based on specific character instructions.
 */
async function generateSingleAvatar(basePrompt: string, style: AvatarStyle, characterDesc: string, side: 'left' | 'right'): Promise<string> {
  const facing = side === 'left' ? 'facing slightly right, looking towards the right' : 'facing slightly left, looking towards the left';
  
  // Construct a detailed prompt to ensure high quality and style adherence
  const finalPrompt = `
    Generate a high-quality anime avatar, headshot/portrait close-up.
    Style: ${style}.
    Character: ${characterDesc}.
    Pose: ${facing}, interacting or looking at their partner.
    Theme/Details: ${basePrompt}.
    Requirements: 1:1 aspect ratio, white or simple colorful background, highly detailed eyes, vibrant colors, clear lines.
    This is the ${side} half of a matching couple profile picture set.
  `.trim();

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [{ text: finalPrompt }],
      },
      config: {
        // No responseMimeType for image models as per guidelines
      }
    });

    // Iterate through parts to find the image
    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) throw new Error("No content generated");

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data found in response");

  } catch (error) {
    console.error(`Error generating ${side} avatar:`, error);
    throw error;
  }
}

/**
 * Orchestrates the generation of a pair of avatars.
 */
export async function generateCoupleAvatars({ prompt, style, coupleType }: GenerateOptions): Promise<{ left: string, right: string }> {
  let leftChar = "Anime boy";
  let rightChar = "Anime girl";

  switch (coupleType) {
    case CoupleType.MF:
      leftChar = "Cool anime boy";
      rightChar = "Cute anime girl";
      break;
    case CoupleType.MM:
      leftChar = "Cool anime boy (Partner A)";
      rightChar = "Cool anime boy (Partner B)";
      break;
    case CoupleType.FF:
      leftChar = "Cute anime girl (Partner A)";
      rightChar = "Cute anime girl (Partner B)";
      break;
    case CoupleType.ANIMAL:
      leftChar = "Cute animal character (Cat/Dog/etc)";
      rightChar = "Cute animal character (Cat/Dog/etc)";
      break;
  }

  // Run in parallel for speed
  const [left, right] = await Promise.all([
    generateSingleAvatar(prompt, style, leftChar, 'left'),
    generateSingleAvatar(prompt, style, rightChar, 'right')
  ]);

  return { left, right };
}
