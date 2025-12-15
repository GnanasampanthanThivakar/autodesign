import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini
// NOTE: You must set NEXT_PUBLIC_GEMINI_API_KEY in your .env.local file
const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

// Models
const textModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
const visionModel = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

export interface ContentPlan {
  day: number;
  hook: string;
  body: string;
  hashtags: string[];
}

export interface DesignStyle {
  colorPalette: string[];
  fontVibe: string;
  layoutStructure: string;
  mood: string;
}

export const Gemini = {
  /**
   * Generates a 30-day content calendar for a given topic.
   */
  async generate30DayPlan(topic: string): Promise<ContentPlan[]> {
    if (!apiKey) throw new Error("Gemini API Key is missing.");
    
    const prompt = `
      Act as an expert social media strategist.
      Create a 30-day content calendar for the topic: "${topic}".
      Return ONLY a raw JSON array (no markdown, no backticks).
      Each item should be an object: 
      { "day": number, "hook": "string", "body": "short caption", "hashtags": ["tag1", "tag2"] }.
      Make the content engaging, viral, and varied (tips, myths, stories, questions).
    `;

    try {
      const result = await textModel.generateContent(prompt);
      const response = await result.response;
      let text = response.text();
      
      // Clean cleanup markdown if present
      text = text.replace(/```json/g, "").replace(/```/g, "").trim();
      
      return JSON.parse(text) as ContentPlan[];
    } catch (error) {
      console.error("Gemini Plan Error:", error);
      throw new Error("Failed to generate content plan.");
    }
  },

  /**
   * Analyzes an image (Base64) to extract its design style.
   */
  async analyzeDesignStyle(base64Image: string): Promise<DesignStyle> {
     if (!apiKey) throw new Error("Gemini API Key is missing.");

     // Convert base64 to GenerativePart
     const imagePart = {
      inlineData: {
        data: base64Image.split(",")[1], // Remove header if present
        mimeType: "image/png", // Assuming PNG for simplicity, usually detected
      },
    };

    const prompt = `
      Analyze this design image as a professional UI/UX designer.
      Extract the "Design DNA" into a JSON object.
      Return ONLY raw JSON (no markdown).
      Format:
      {
        "colorPalette": ["#hex1", "#hex2", "#hex3"],
        "fontVibe": "Descriptive adj (e.g., Bold Sans-Serif, Elegant Serif)",
        "layoutStructure": "Brief description of how elements are arranged",
        "mood": "Overall aesthetic (e.g., Minimalist, Cyberpunk, Corporate)"
      }
    `;

    try {
        const result = await visionModel.generateContent([prompt, imagePart]);
        const response = await result.response;
        let text = response.text();
        
        text = text.replace(/```json/g, "").replace(/```/g, "").trim();
        return JSON.parse(text) as DesignStyle;
    } catch (error) {
        console.error("Gemini Vision Error:", error);
        throw new Error("Failed to analyze design style.");
    }
  }
};
