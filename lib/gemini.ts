import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

function getModel() {
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured");
  return new GoogleGenerativeAI(apiKey).getGenerativeModel({ model: "gemini-1.5-flash" });
}

export async function generateText(prompt: string) {
  const result = await getModel().generateContent(prompt);
  return result.response.text();
}

/** Removes markdown fences and other fluff to parse JSON. */
export function cleanAndParseJSON<T>(text: string): T {
  const clean = (str: string) => {
    return str
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
  };

  try {
    return JSON.parse(text) as T;
  } catch (firstError) {
    const cleaned = clean(text);
    try {
      return JSON.parse(cleaned) as T;
    } catch (secondError) {
      // Find the bounds of JSON brackets
      const braceStart = cleaned.indexOf("{");
      const braceEnd = cleaned.lastIndexOf("}");
      if (braceStart !== -1 && braceEnd !== -1 && braceEnd > braceStart) {
        try {
          return JSON.parse(cleaned.slice(braceStart, braceEnd + 1)) as T;
        } catch (thirdError) {
          // If it's an array bracket
          const bracketStart = cleaned.indexOf("[");
          const bracketEnd = cleaned.lastIndexOf("]");
          if (bracketStart !== -1 && bracketEnd !== -1 && bracketEnd > bracketStart) {
            try {
              return JSON.parse(cleaned.slice(bracketStart, bracketEnd + 1)) as T;
            } catch (fourthError) {
              throw new Error("Unable to parse AI response as JSON: " + text);
            }
          }
        }
      }
      throw new Error("Unable to parse AI response as JSON: " + text);
    }
  }
}

export function clipText(text: string) {
  return text.replace(/\s+/g, " ").trim().slice(0, 24000);
}
