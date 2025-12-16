import { GoogleGenAI } from "@google/genai";
import { AnalysisResult, GroundingSource } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to extract JSON from markdown code blocks or raw text
function extractJson(text: string): any {
  if (!text) return null;
  
  let cleanText = text;

  // 1. Remove Markdown code blocks if present (standard or json-tagged)
  cleanText = cleanText.replace(/```(?:json)?\s*/gi, "").replace(/```/g, "");

  // 2. Locate the outermost JSON object
  const firstOpen = cleanText.indexOf('{');
  const lastClose = cleanText.lastIndexOf('}');
  
  if (firstOpen !== -1 && lastClose !== -1) {
    cleanText = cleanText.substring(firstOpen, lastClose + 1);
  } else {
      throw new Error("No JSON object found in response text.");
  }

  // 3. Remove non-printable control characters that break JSON.parse
  cleanText = cleanText.replace(/[\u0000-\u001F\u007F-\u009F]/g, (c) => {
      return c === '\n' || c === '\r' || c === '\t' ? c : '';
  });

  // 4. Fix common LLM JSON syntax errors: Remove trailing commas before closing braces/brackets
  // Matches: , followed by whitespace (optional), followed by } or ]
  cleanText = cleanText.replace(/,(\s*[}\]])/g, '$1');

  try {
    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Failed to parse JSON from AI response:", error);
    // Log the text snippet around the error for debugging (in console)
    console.debug("Cleaned Text snippet:", cleanText.substring(0, 500) + "...");
    throw new Error("فشل في تحليل بيانات الاستجابة (خطأ في التنسيق). يرجى المحاولة مرة أخرى.");
  }
}

async function generateAnalysis(url: string, imageBase64: string | null, useSearch: boolean): Promise<{ data: AnalysisResult; sources: GroundingSource[] }> {
    const prompt = `
    You are an expert Social Media Auditor.
    
    **INPUTS:**
    1. URL: "${url}"
    2. Image Provided: ${imageBase64 ? "YES (Screenshot of the profile)" : "NO"}
    
    **TASK:** Audit this social media profile.
    
    **PROCESS:**
    1.  **Image Analysis (Priority High):** If an image is provided, extract EXACT stats (Followers, Following, Posts), read the Bio text literally, and analyze the grid's Visual Style/Colors directly from the pixels.
    2.  ${useSearch ? "**Search Context:** Use Google Search to find recent posts, trending topics related to this account, and verify details." : "**Inference Mode:** Use the URL and Image to infer the niche and content strategy."}
    3.  **Strategy Generation:** Based on the data, build a growth plan.
    
    **FALLBACK INSTRUCTIONS:**
    *   If the image is blurry or search fails, INFER logical data based on the niche.
    *   **NEVER return an empty response.**
    
    **REQUIRED OUTPUT (JSON ONLY):**
    Return a SINGLE valid JSON object in ARABIC.
    *   Strict JSON syntax.
    *   No trailing commas.
    *   Ensure all array items are separated by commas.
    
    Structure:
    {
      "pageName": "Page Name (from image/search)",
      "niche": "Specific Niche",
      "summary": "Professional summary of the account status",
      "profileStats": {
        "followers": "Exact number from image if avail",
        "following": "Exact number from image if avail",
        "postsCount": "Exact number from image if avail",
        "bio": "Bio text found"
      },
      "recentPostsDetected": [
        { "titleOrTopic": "Topic", "insight": "Analysis" }
      ],
      "audience": {
        "type": "Persona",
        "interests": ["A", "B"],
        "painPoints": ["X", "Y"]
      },
      "brandVoice": "Voice description",
      "visualStyle": "Visual description (colors, vibe)",
      "competitors": [ { "name": "Competitor", "keyTakeaway": "Insight" } ],
      "recommendedHashtags": ["#tag1", "#tag2"],
      "swot": {
        "strengths": ["S1"], "weaknesses": ["W1"], "opportunities": ["O1"], "threats": ["T1"]
      },
      "postingTimes": ["Time 1", "Time 2"],
      "engagementStrategy": ["Step 1", "Step 2"],
      "growthTips": ["Tip 1", "Tip 2", "Tip 3"],
      "contentPlan": [
        { "day": "Day 1", "topic": "T", "format": "Reel", "idea": "I", "hook": "H" }
        // ... 7 days
      ]
    }
    `;

    const config: any = {
        maxOutputTokens: 8000,
        safetySettings: [
            { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
            { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
            { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
            { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
        ],
    };

    if (useSearch) {
        config.tools = [{ googleSearch: {} }];
    } else {
        config.responseMimeType = "application/json";
    }

    // Prepare contents parts
    const parts: any[] = [{ text: prompt }];
    
    if (imageBase64) {
        // Strip the data:image/...;base64, prefix if present for the API call
        const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
        parts.push({
            inlineData: {
                mimeType: "image/jpeg", // We'll assume jpeg/png compatibility
                data: cleanBase64
            }
        });
    }

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: { parts },
        config: config,
    });

    if (!response.candidates || response.candidates.length === 0) {
        throw new Error("No candidates returned");
    }

    const candidate = response.candidates[0];
    
    let text = response.text;
    
    if (!text && candidate.content?.parts) {
      text = candidate.content.parts.map(p => p.text || '').join('');
    }

    if (!text) {
        throw new Error("EMPTY_RESPONSE"); 
    }

    const parsedData = extractJson(text) as AnalysisResult;
    
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = chunks
      .filter((c: any) => c.web?.uri && c.web?.title)
      .map((c: any) => ({ title: c.web.title, url: c.web.uri }));

    return { data: parsedData, sources };
}

export async function analyzeUrl(url: string, imageBase64: string | null = null): Promise<{ data: AnalysisResult; sources: GroundingSource[] }> {
  try {
    // Attempt 1: Try with Google Search Grounding + Image
    return await generateAnalysis(url, imageBase64, true);
  } catch (error: any) {
    console.warn("Primary analysis with search failed:", error.message);
    
    const isRetryable = error.message === "EMPTY_RESPONSE" || 
                        error.message.includes("STOP") || 
                        error.message.includes("SAFETY") ||
                        error.message.includes("JSON") ||
                        error.message.includes("تنسيق");

    if (isRetryable) {
         console.log("Attempting fallback analysis (Inference Mode with JSON Enforcement)...");
         try {
             // Attempt 2: Try without tools (Inference/Simulation) + Force JSON Mode + Image
             return await generateAnalysis(url, imageBase64, false);
         } catch (fallbackError: any) {
             console.error("Fallback analysis also failed:", fallbackError);
             throw new Error("لم نتمكن من تحليل الصفحة بشكل صحيح. يرجى التأكد من الرابط أو الصورة والمحاولة مرة أخرى.");
         }
    }
    
    throw new Error("حدث خطأ غير متوقع أثناء الاتصال بالذكاء الاصطناعي.");
  }
}