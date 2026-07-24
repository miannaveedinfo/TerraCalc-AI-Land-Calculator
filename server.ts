import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client lazily or gracefully handle missing key
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    app: "TerraCalc AI - Land Calculator & Property Assistant",
    time: new Date().toISOString(),
  });
});

// Property AI Analysis Endpoint
app.post("/api/gemini/analyze-property", async (req, res) => {
  try {
    const {
      address,
      city,
      landSize,
      unit,
      shape,
      currentZoning,
      proposedUse,
      budget,
      topography,
      roadAccess,
      notes,
    } = req.body;

    if (!landSize || !unit) {
      return res.status(400).json({
        error: "Missing required property details (landSize and unit).",
      });
    }

    const ai = getGeminiClient();

    const prompt = `
You are an expert Senior Real Estate Valuation Officer, Chartered Land Surveyor, and Urban Planning Specialist.
Analyze the following land plot and return a rigorous, realistic assessment report in strict JSON format:

Land Details:
- Address/Location: ${address || "Not specified"} (${city || "General Urban/Suburban Region"})
- Land Area Size: ${landSize} ${unit}
- Boundary Shape: ${shape || "Standard / Irregular"}
- Current Zoning Class: ${currentZoning || "Residential / Mixed"}
- Proposed Project/Use: ${proposedUse || "Multi-family Residential or Mixed Commercial"}
- Estimated Budget/Capital: ${budget ? `${budget}` : "Standard market investment"}
- Topography: ${topography || "Flat / Standard Grade"}
- Access Road Width: ${roadAccess || "Standard asphalt access road"}
- Additional Notes: ${notes || "None"}

Please evaluate and output a json object with:
1. "estimatedValuationLow": realistic lower bound market valuation total estimated number (integer in USD/currency).
2. "estimatedValuationHigh": realistic upper bound market valuation total estimated number (integer in USD/currency).
3. "currencySymbol": string (e.g. "$").
4. "pricePerUnitText": string (e.g. "$45 / sq ft" or "$180,000 / acre").
5. "feasibilityScore": integer between 0 and 100.
6. "marketOutlook": string ("High Growth", "Stable", "Moderate Risk", etc.)
7. "zoningCompliance": string summary of zoning feasibility and allowable Floor Area Ratio (FAR).
8. "recommendedUse": concise recommended highest-and-best-use title.
9. "developmentStrategy": array of 4-5 strategic step-by-step action items for land development.
10. "risksAndMitigations": array of objects { "risk": string, "mitigation": string } (3 items).
11. "financialHighlights": object with { "estimatedBuildCost": string, "projectedGFA": string, "estimatedROI": string, "paybackPeriodYears": string }.
12. "summaryNarrative": comprehensive 2-paragraph professional synthesis and executive recommendation.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction:
          "You are TerraCalc AI, an authoritative, data-driven real estate land surveyor and investment analyst. Always return strictly valid JSON.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            estimatedValuationLow: { type: Type.NUMBER },
            estimatedValuationHigh: { type: Type.NUMBER },
            currencySymbol: { type: Type.STRING },
            pricePerUnitText: { type: Type.STRING },
            feasibilityScore: { type: Type.NUMBER },
            marketOutlook: { type: Type.STRING },
            zoningCompliance: { type: Type.STRING },
            recommendedUse: { type: Type.STRING },
            developmentStrategy: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            risksAndMitigations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  risk: { type: Type.STRING },
                  mitigation: { type: Type.STRING },
                },
                required: ["risk", "mitigation"],
              },
            },
            financialHighlights: {
              type: Type.OBJECT,
              properties: {
                estimatedBuildCost: { type: Type.STRING },
                projectedGFA: { type: Type.STRING },
                estimatedROI: { type: Type.STRING },
                paybackPeriodYears: { type: Type.STRING },
              },
              required: [
                "estimatedBuildCost",
                "projectedGFA",
                "estimatedROI",
                "paybackPeriodYears",
              ],
            },
            summaryNarrative: { type: Type.STRING },
          },
          required: [
            "estimatedValuationLow",
            "estimatedValuationHigh",
            "currencySymbol",
            "pricePerUnitText",
            "feasibilityScore",
            "marketOutlook",
            "zoningCompliance",
            "recommendedUse",
            "developmentStrategy",
            "risksAndMitigations",
            "financialHighlights",
            "summaryNarrative",
          ],
        },
      },
    });

    const jsonText = response.text ? response.text.trim() : "{}";
    const parsedData = JSON.parse(jsonText);
    return res.json({ success: true, report: parsedData });
  } catch (error: any) {
    console.error("Error in /api/gemini/analyze-property:", error);
    return res.status(500).json({
      success: false,
      error: error?.message || "Failed to generate AI land valuation report.",
    });
  }
});

// Property Consultation Chat Endpoint
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages, propertyContext } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format." });
    }

    const ai = getGeminiClient();

    const systemPrompt = `
You are TerraBot, the intelligent Property & Land AI Assistant for TerraCalc AI.
Your expertise covers:
- Land area calculation conversions (sq ft, acres, hectares, marla, kanal, sq m, sq yds).
- Zoning laws, Floor Area Ratio (FAR), setback rules, and building footprint yields.
- Real estate investment metrics (Cap Rate, Net Operating Income, Debt Service Coverage Ratio, IRR, Mortgage Amortization).
- Property surveying, soil & topography checks, and civil engineering advice.

Current Active Land Context (if provided by user):
${
  propertyContext
    ? JSON.stringify(propertyContext, null, 2)
    : "No property currently loaded in session."
}

Provide clear, professional, well-structured markdown answers with bullet points and calculated metrics where appropriate. Keep answers practical and actionable.
`;

    // Convert messages to Gemini format or send prompt
    const formattedHistory = messages.map((msg: { sender: string; text: string }) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }],
    }));

    // Last user message
    const lastMsg = formattedHistory[formattedHistory.length - 1];

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: [
        { role: "user", parts: [{ text: `System context: ${systemPrompt}` }] },
        ...formattedHistory,
      ],
    });

    const replyText = response.text || "I apologize, but I could not generate a response. Please try again.";

    return res.json({ success: true, reply: replyText });
  } catch (error: any) {
    console.error("Error in /api/gemini/chat:", error);
    return res.status(500).json({
      success: false,
      error: error?.message || "Failed to process AI chat request.",
    });
  }
});

// Serve frontend in dev / prod
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`TerraCalc AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
