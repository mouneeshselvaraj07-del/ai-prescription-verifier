import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResponse } from '../types';
import { supportedLanguages } from "../lib/translations";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        extractedDrugs: {
            type: Type.ARRAY,
            description: "List of drugs extracted from the prescription.",
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING, description: "Name of the drug." },
                    dosage: { type: Type.STRING, description: "Dosage of the drug (e.g., '500mg')." },
                    frequency: { type: Type.STRING, description: "Frequency of administration (e.g., 'twice a day')." },
                },
                required: ["name", "dosage", "frequency"],
            },
        },
        interactionAnalysis: {
            type: Type.OBJECT,
            description: "Analysis of potential drug interactions.",
            properties: {
                riskLevel: {
                    type: Type.STRING,
                    description: "Overall risk level of drug interactions.",
                    enum: ['None', 'Low', 'Moderate', 'High', 'Unknown'],
                },
                explanation: {
                    type: Type.STRING,
                    description: "A brief explanation of the findings.",
                },
            },
            required: ["riskLevel", "explanation"],
        },
        dosageChecks: {
            type: Type.ARRAY,
            description: "Age-specific dosage appropriateness check for each drug.",
            items: {
                type: Type.OBJECT,
                properties: {
                    drugName: { type: Type.STRING, description: "Name of the drug being checked." },
                    status: {
                        type: Type.STRING,
                        description: "Status of the dosage appropriateness.",
                        enum: ['Appropriate', 'High', 'Low', 'Consult Specialist', 'Unknown'],
                    },
                    reason: {
                        type: Type.STRING,
                        description: "Reasoning for the dosage status.",
                    },
                },
                required: ["drugName", "status", "reason"],
            },
        },
        alternativeSuggestions: {
            type: Type.STRING,
            description: "Suggestions for safer alternatives if issues are detected.",
        },
    },
    required: ["extractedDrugs", "interactionAnalysis", "dosageChecks", "alternativeSuggestions"],
};

export const analyzePrescription = async (
  patientAge: number,
  language: string,
  prescriptionText?: string,
  prescriptionImage?: { mimeType: string; data: string }
): Promise<AnalysisResponse> => {

  const languageName = supportedLanguages[language as keyof typeof supportedLanguages] || 'English';

  const systemInstruction = `You are a sophisticated AI medical assistant. Your role is to analyze a medical prescription for a patient of a specific age. You must not provide definitive medical advice, but rather analyze the provided information based on common medical knowledge and guidelines. Adhere strictly to the JSON schema provided, including the exact enum values for 'riskLevel' and 'status'. If information cannot be determined, use 'Unknown'. Your entire response, including all user-facing text fields like 'explanation', 'reason', and 'alternativeSuggestions' within the JSON output, must be in ${languageName}.`;
  
  const userPrompt = `Please analyze the following prescription for a ${patientAge}-year-old patient.
  
  Prescription Text: "${prescriptionText || 'Not provided.'}"
  
  Based on the provided prescription (text and/or image), perform the following tasks:
  1.  **Extract Drugs**: Identify each drug, its dosage, and frequency.
  2.  **Interaction Analysis**: Analyze potential interactions between all listed drugs. Categorize the risk.
  3.  **Dosage Check**: For each drug, check if the dosage is within typical guidelines for the patient's age.
  4.  **Alternative Suggestions**: If any high-risk interactions or significant dosage issues are found, suggest potential alternative medications or actions (like 'Consult the prescribing doctor'). If no issues are found, state that the regimen appears standard.
  
  Return ONLY a valid JSON object matching the provided schema. All text in the response must be in ${languageName}.`;

  const parts: ({ text: string } | { inlineData: { mimeType: string; data: string } })[] = [{ text: userPrompt }];
  if (prescriptionImage) {
    parts.unshift({ inlineData: prescriptionImage });
  }

  const result = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: { parts },
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema,
    },
  });

  try {
    const jsonString = result.text.trim();
    const parsedJson = JSON.parse(jsonString);
    return parsedJson as AnalysisResponse;
  } catch (e) {
    console.error("Failed to parse JSON response:", result.text);
    throw new Error("The model returned an invalid response format.");
  }
};