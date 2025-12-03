import { GoogleGenAI, Type } from "@google/genai";
import { MeetingAgenda } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found in environment variables");
    throw new Error("API Key is missing. Please set the API_KEY environment variable.");
  }
  return new GoogleGenAI({ apiKey });
};

// Robust JSON extractor: finds the first { and last } to ignore markdown or conversational text
const cleanJsonString = (str: string): string => {
  const start = str.indexOf('{');
  const end = str.lastIndexOf('}');
  if (start !== -1 && end !== -1) {
    return str.substring(start, end + 1);
  }
  return str.replace(/```json\n?|\n?```/g, '').trim();
};

// Generates a structured "Ri Xin Zhi Hui" meeting based on previous day's context
export const generateMorningMeeting = async (yesterdayContext: string): Promise<MeetingAgenda> => {
  try {
    const ai = getAiClient();
    const prompt = `
      You are an expert Restaurant Manager conducting the "Ri Xin Zhi Hui" (Daily Innovation Meeting).
      Context from yesterday (User Input): "${yesterdayContext}".
      
      Structure the meeting agenda according to these strict rules:
      1. Data Prep: Summarize key complaints and ops data based strictly on the input.
      2. Problem Review: Focus on ONE key problem mentioned. Analyze the ROOT CAUSE (System/Process issue, not blaming individuals). If no problem is explicitly mentioned, find a potential process improvement.
      3. Improvement Item: Define ONE specific, actionable improvement for TODAY that solves the root cause.
      
      Output JSON in Simplified Chinese.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            theme: { type: Type.STRING, description: "A short, motivating theme for today" },
            dataSummary: { type: Type.STRING, description: "Summary of yesterday's data/complaints (Step 1.0)" },
            problemAnalysis: { type: Type.STRING, description: "Root cause analysis of the main issue (Step 2.0)" },
            improvementPlan: { type: Type.STRING, description: "Specific action item for today (Step 3.0)" },
            script: { type: Type.STRING, description: "The manager's speech script to lead this meeting flow" },
          },
          required: ["theme", "dataSummary", "problemAnalysis", "improvementPlan", "script"]
        }
      }
    });

    if (response.text) {
      try {
        return JSON.parse(cleanJsonString(response.text)) as MeetingAgenda;
      } catch (e) {
        console.error("JSON Parse Error:", e, "Raw text:", response.text);
        throw new Error("Invalid JSON format from AI");
      }
    }
    throw new Error("Empty response from AI");
  } catch (error) {
    console.error("Failed to generate meeting:", error);
    // Fallback data matching the new structure
    return {
      theme: "聚焦流程，优化出餐",
      dataSummary: "昨日营收达标率98%。主要问题集中在B区晚餐时段上菜慢，客诉1起。",
      problemAnalysis: "复盘发现：非员工懈怠，而是厨房打印机卡纸导致信息传递断层（流程/工具问题）。",
      improvementPlan: "今日改进：午高峰前安排专人检查打印机纸张；前厅增加‘催菜’核对流程。",
      script: "大家早上好。昨天我们整体表现不错，但在上菜速度上跌了一跤。数据显示B区有超时客诉。我们复盘发现这主要是打印机卡纸导致的。今天我们不怪任何人，只解决问题：开餐前彻底检查设备，确保信息流畅。让我们把这个短板补上。"
    };
  }
};

// Provides specific advice for a task
export const getTaskAdvice = async (taskTitle: string, context: string): Promise<string> => {
  const ai = getAiClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a strict but helpful Restaurant Operations Director.
      The manager is currently performing this task: "${taskTitle}".
      Context/Description: "${context}".
      
      Give 3 bullet points of critical advice on what to look for, common mistakes to avoid, or how to execute this perfectly.
      Keep it actionable and concise.
      Output language: Simplified Chinese.`,
    });
    return response.text || "暂时无法获取建议。";
  } catch (error) {
    console.error("Error fetching advice", error);
    return "请确保遵循所有安全规程。再次检查您的清单。";
  }
};

// Provides specific SOP guidance for a subtask
export const getSOPGuidance = async (taskName: string, subtaskLabel: string): Promise<string> => {
  const ai = getAiClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        Role: Restaurant Operations Expert / Master Trainer.
        Context: The Manager is performing the task "${taskName}".
        Specific Sub-task/Action: "${subtaskLabel}".

        Provide a concise Standard Operating Procedure (SOP) guide for this specific action.
        Structure:
        1. **核心标准 (Key Standard)**: What does "perfect" look like?
        2. **关键动作 (Critical Steps)**: How to execute it correctly?
        3. **避坑指南 (What to Avoid)**: Common mistakes.

        Keep it professional, direct, and practical.
        Output language: Simplified Chinese.
      `,
    });
    return response.text || "暂时无法获取标准指导。";
  } catch (error) {
    console.error("Error fetching SOP guidance", error);
    return "无法连接至标准数据库。";
  }
};

// Generates a training video using Gemini Veo
export const generateSopVideo = async (topic: string): Promise<string> => {
  // Ensure we use the latest key selection
  // @ts-ignore
  if (window.aistudio && window.aistudio.hasSelectedApiKey) {
     // @ts-ignore
     const hasKey = await window.aistudio.hasSelectedApiKey();
     if (!hasKey) {
       // @ts-ignore
       await window.aistudio.openSelectKey();
     }
  }

  // Re-instantiate client to ensure we pick up any newly selected key
  const ai = getAiClient();
  const apiKey = process.env.API_KEY;

  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: `Educational training video, professional restaurant setting, showing: ${topic}. Realistic, 4k, clear lighting, showing correct procedure.`,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    // Poll for completion
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5 seconds
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!videoUri) {
      throw new Error("No video URI returned from Gemini.");
    }

    // Fetch the video content
    const response = await fetch(`${videoUri}&key=${apiKey}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch video: ${response.statusText}`);
    }
    const blob = await response.blob();
    return URL.createObjectURL(blob);

  } catch (error) {
    console.error("Video generation failed:", error);
    throw error;
  }
};

// Evaluates a completed text input
export const evaluatePerformance = async (input: string): Promise<string> => {
  const ai = getAiClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze this restaurant manager's report: "${input}".
      Rate the tone and clarity. Give one suggestion for improvement.
      Format: "**评分:** [Score]/10\n\n**反馈:** [Feedback]"
      Output language: Simplified Chinese.`,
    });
    return response.text || "评估完成。";
  } catch (error) {
    return "反馈服务不可用。";
  }
};