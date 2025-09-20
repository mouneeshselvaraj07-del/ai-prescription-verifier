export interface ExtractedDrug {
  name: string;
  dosage: string;
  frequency: string;
}

export interface InteractionAnalysis {
  riskLevel: 'None' | 'Low' | 'Moderate' | 'High' | 'Unknown';
  explanation: string;
}

export interface DosageCheck {
  drugName: string;
  status: 'Appropriate' | 'High' | 'Low' | 'Consult Specialist' | 'Unknown';
  reason: string;
}

export interface AnalysisResponse {
  extractedDrugs: ExtractedDrug[];
  interactionAnalysis: InteractionAnalysis;
  dosageChecks: DosageCheck[];
  alternativeSuggestions: string;
}

// Types for translation
export type TranslationSet = {
  [lang: string]: string;
};

export type Translations = {
  [key: string]: TranslationSet;
};

// Types for Chatbot
export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}