import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export interface SEODashboardData {
  healthScore: number;
  summary: {
    status: "Good" | "Warning" | "Critical";
    biggestOpportunity: string;
    biggestRisk: string;
    topActions: string[];
    dataConfidence: number;
  };
  metrics: {
    visibility: {
      impressions: { current: number; change: number };
      avgPosition: { current: number; change: number };
      top10Count: { current: number; change: number };
      top3Count: { current: number; change: number };
      newKeywords: number;
      lostKeywords: number;
    };
    traffic: {
      clicks: { current: number; change: number };
      users: { current: number; change: number };
      ctr: { current: number; change: number };
      sessions: number;
    };
    value: {
      engagementRate: { current: number; change: number };
      avgTime: { current: string; change: number };
      conversions: { current: number; change: number };
      servicePageTraffic: number;
      blogTraffic: number;
    };
  };
  charts: {
    trends: Array<{
      date: string;
      impressions: number;
      clicks: number;
      avgPosition: number;
      ctr: number;
      engagement: number;
    }>;
  };
  opportunities: {
    keywords: Array<{ keyword: string; pos: number; vol: number; opportunity: string; priority: "High" | "Medium" }>;
    pages: Array<{ url: string; issue: string; type: string; impact: string }>;
  };
  actionQueue: Array<{
    priority: "High" | "Medium" | "Low";
    issue: string;
    evidence: string;
    target: string;
    action: string;
    expectedResult: string;
    owner: string;
    status: string;
  }>;
  risks: Array<{
    type: string;
    severity: "High" | "Medium";
    affected: string;
    impact: string;
    trackingIssue?: boolean;
  }>;
}

export async function analyzeSEOReport(reportText: string): Promise<SEODashboardData> {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
    You are a Senior SEO Strategist. Analyze the following SEO report text and convert it into a structured 7-tab diagnostic dashboard JSON.
    
    REPORT TEXT:
    ${reportText}

    IMPORTANT: 
    1. All text fields (summary, opportunity, risk, issue, action, expectedResult) MUST be in Vietnamese.
    2. Extract or estimate deep data points. If a metric isn't mentioned, infer a realistic value based on the report's performance tone.
    
    The JSON structure MUST follow this interface:
    {
      "healthScore": 0-100,
      "summary": {
        "status": "Good" | "Warning" | "Critical",
        "biggestOpportunity": "string (VN)",
        "biggestRisk": "string (VN)",
        "topActions": ["string (VN)"],
        "dataConfidence": 0-100
      },
      "metrics": {
        "visibility": { "impressions": { "current": num, "change": % }, "avgPosition": { "current": num, "change": abs }, "top10Count": { "current": num, "change": abs }, "top3Count": { "current": num, "change": abs }, "newKeywords": num, "lostKeywords": num },
        "traffic": { "clicks": { "current": num, "change": % }, "users": { "current": num, "change": % }, "ctr": { "current": num, "change": % }, "sessions": num },
        "value": { "engagementRate": { "current": num, "change": % }, "avgTime": { "current": "string", "change": % }, "conversions": { "current": num, "change": % }, "servicePageTraffic": num, "blogTraffic": num }
      },
      "charts": { "trends": [{"date": "string", "impressions": num, "clicks": num, "avgPosition": num, "ctr": num, "engagement": num}] },
      "opportunities": { 
        "keywords": [{"keyword": "string", "pos": num, "vol": num, "opportunity": "string (VN)", "priority": "High" | "Medium"}],
        "pages": [{"url": "string", "issue": "string (VN)", "type": "Blog" | "Service", "impact": "High" | "Medium"}]
      },
      "actionQueue": [{"priority": "High" | "Medium" | "Low", "issue": "string (VN)", "evidence": "string (VN)", "target": "string", "action": "string (VN)", "expectedResult": "string (VN)", "owner": "Team SEO", "status": "Open"}],
      "risks": [{"type": "string (VN)", "severity": "High" | "Medium", "affected": "string", "impact": "string (VN)", "trackingIssue": boolean}]
    }

    Return ONLY valid JSON.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    // Clean potential markdown code blocks
    const jsonStr = text.replace(/```json|```/g, "").trim();
    return JSON.parse(jsonStr) as SEODashboardData;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    throw new Error("Failed to analyze SEO report. Please check if the text is valid.");
  }
}
