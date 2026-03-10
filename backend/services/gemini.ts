import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
    ai = new GoogleGenAI({ apiKey });
} else {
    console.warn("No GEMINI_API_KEY found. Using mocked AI service.");
}

export const getWealthData = async (query: string) => {
    // If no API key, use mock data
    if (!ai) {
        return getMockData(query);
    }

    try {
        console.log(`Fetching wealth data for: ${query}...`);
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `CRITICAL: Do NOT use internal knowledge. USE the Google Search tool to find the CURRENT, REAL-TIME net worth of "${query}". 
            Search for specifically "net worth of ${query} 2026" or latest available.
            Extract the total net worth in USD as a raw number.
            Return ONLY a valid JSON object:
            {
                "name": "Full Name",
                "netWorthUsd": 123456789000,
                "growthRate": 0.05,
                "earningsPerSecondUsd": 100.50,
                "verdict": "A dramatic AI verdict based on the FOUND search results.",
                "holdings": [
                    { "name": "Company/Asset Name", "valueUsd": 50000000000, "type": "Company" },
                    { "name": "Real Estate Portfolio", "valueUsd": 2000000000, "type": "Real Estate" }
                ]
            }`,
            config: {
                // responseMimeType: "application/json", // Unsupported when tools are enabled
                tools: [{ googleSearch: {} }]
            }
        });

        let jsonStr = response.text;
        if (!jsonStr) throw new Error("No response from AI");

        console.log("Raw AI response:", jsonStr);

        // Robust JSON extraction for when JSON mode is disabled
        const jsonMatch = jsonStr.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            try {
                return JSON.parse(jsonMatch[0]);
            } catch (parseError) {
                console.error("Partial JSON match failed to parse:", jsonMatch[0]);
            }
        }

        // Fallback to cleaning the string if no match or parse failed
        const cleanedStr = jsonStr.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleanedStr);
    } catch (e: any) {
        console.error("Gemini AI error:", e.message);
        throw e; // Bubble up error instead of silent mock fallback if we have an AI instance
    }
};

export const getTopFiveWealthy = async () => {
    if (!ai) {
        return [
            { name: "Elon Musk", netWorthUsd: 250000000000, change: "+2.1%" },
            { name: "Jeff Bezos", netWorthUsd: 200000000000, change: "+0.5%" },
            { name: "Bernard Arnault", netWorthUsd: 220000000000, change: "-1.2%" },
            { name: "Mark Zuckerberg", netWorthUsd: 170000000000, change: "+3.4%" },
            { name: "Larry Ellison", netWorthUsd: 140000000000, change: "+0.8%" }
        ];
    }

    try {
        console.log("Fetching global Top 5 wealth leaderboard...");
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Use the Google Search tool to find the current TOP 5 wealthiest people in the world as of today in 2026. 
            Return ONLY a valid JSON array of objects with this structure:
            [
                { "name": "Name", "netWorthUsd": 123000000000, "change": "+1.2%" },
                ...
            ]`,
            config: {
                tools: [{ googleSearch: {} }]
            }
        });

        const jsonStr = response.text;
        if (!jsonStr) throw new Error("No response from AI");
        const jsonMatch = jsonStr.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
        return JSON.parse(jsonStr);
    } catch (e: any) {
        console.error("Top 5 AI fetch error:", e.message);
        return [];
    }
};

const getMockData = (query: string) => {
    const q = query.toLowerCase();
    let data = {
        name: "Elon Musk",
        netWorthUsd: 250000000000,
        growthRate: 0.12,
        earningsPerSecondUsd: 951.29,
        verdict: "His wealth alone could fund several space colonies."
    };

    if (q.includes("bezos")) {
        data = {
            name: "Jeff Bezos",
            netWorthUsd: 200000000000,
            growthRate: 0.08,
            earningsPerSecondUsd: 507.35,
            verdict: "A fortune built on the world's desire for one-day shipping."
        };
    } else if (q.includes("arnaul") || q.includes("bernard")) {
        data = {
            name: "Bernard Arnault",
            netWorthUsd: 220000000000,
            growthRate: 0.06,
            earningsPerSecondUsd: 418.56,
            verdict: "The ultimate purveyor of luxury, turning exclusivity into infinite capital."
        };
    } else if (q.includes("zuckerberg")) {
        data = {
            name: "Mark Zuckerberg",
            netWorthUsd: 170000000000,
            growthRate: 0.15,
            earningsPerSecondUsd: 808.62,
            verdict: "Monetizing human connection at an astronomical scale."
        };
    }

    return data;
};
