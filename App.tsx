
import React, { useState, useCallback, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import type { Chat } from "@google/genai";
import { Header } from './components/Header';
import { PrescriptionInputForm } from './components/PrescriptionInputForm';
import { AnalysisResult } from './components/AnalysisResult';
import { Disclaimer } from './components/Disclaimer';
import { Spinner } from './components/Spinner';
import { Chatbot } from './components/Chatbot';
import { analyzePrescription } from './services/geminiService';
import type { AnalysisResponse } from './types';
import { useTranslations } from './hooks/useTranslations';
import { supportedLanguages } from './lib/translations';
import { PlayIcon, PauseIcon, StopIcon } from './components/icons';
import { useTextToSpeech } from './hooks/useTextToSpeech';

const API_KEY = process.env.API_KEY;
let ai: GoogleGenAI | null = null;
if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
    console.error("API_KEY environment variable is not set.");
}


const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<string>('en');
  const [chat, setChat] = useState<Chat | null>(null);
  const t = useTranslations(language);
  const { isPlaying, isPaused, play, pause, stop, isSupported: isSpeechSupported } = useTextToSpeech();

  // Stop speech synthesis on component unmount or language change
  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop, language]);
  
  const riskLevelMap: { [key: string]: string } = {
    'None': 'riskNone',
    'Low': 'riskLow',
    'Moderate': 'riskModerate',
    'High': 'riskHigh',
    'Unknown': 'riskUnknown'
  };

  const generateSpeechSummary = useCallback((result: AnalysisResponse): string => {
    let summary = t('ttsSummaryIntro');

    if (result.extractedDrugs.length > 0) {
        const drugNames = result.extractedDrugs.map(d => d.name).join(', ');
        const count = result.extractedDrugs.length;
        summary += ` ${t('ttsExtractedDrugs').replace('{count}', count.toString()).replace('{drugNames}', drugNames)}`;
    }

    const translatedRiskLevel = t(riskLevelMap[result.interactionAnalysis.riskLevel] || 'riskUnknown');
    summary += ` ${t('ttsInteractionRisk').replace('{riskLevel}', translatedRiskLevel)}`;

    const dosageIssues = result.dosageChecks.filter(d => d.status !== 'Appropriate' && d.status !== 'Unknown');
    if (dosageIssues.length > 0) {
         summary += ` ${t('ttsDosageChecks').replace('{count}', dosageIssues.length.toString())}`;
    }

    if (result.interactionAnalysis.riskLevel === 'None' && dosageIssues.length === 0) {
         summary += ` ${t('ttsNoIssues')}`;
    }

    if (result.alternativeSuggestions && !['n/a', 'none', ''].includes(result.alternativeSuggestions.toLowerCase().trim())) {
        summary += ` ${t('ttsAlternatives')}`;
    }

    return summary;
  }, [t, riskLevelMap]);


  const handlePlayPause = useCallback(() => {
    if (isPlaying) {
      pause();
    } else if (analysisResult) {
      const summary = generateSpeechSummary(analysisResult);
      play(summary, language);
    }
  }, [isPlaying, analysisResult, language, pause, play, generateSpeechSummary]);

  const handleStop = useCallback(() => {
    stop();
  }, [stop]);

  const handleAnalyze = useCallback(async (patientAge: number, prescriptionText: string, prescriptionImage: File | null) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    setChat(null); // Reset chat on new analysis
    stop(); // Stop any previous speech

    try {
      let imagePart: { mimeType: string; data: string } | undefined = undefined;
      if (prescriptionImage) {
        const reader = new FileReader();
        const base64String = await new Promise<string>((resolve, reject) => {
          reader.onload = () => resolve((reader.result as string).split(',')[1]);
          reader.onerror = error => reject(error);
          reader.readAsDataURL(prescriptionImage);
        });
        imagePart = {
          mimeType: prescriptionImage.type,
          data: base64String,
        };
      }

      const result = await analyzePrescription(patientAge, language, prescriptionText, imagePart);
      setAnalysisResult(result);
      
      const summary = generateSpeechSummary(result);
      play(summary, language);

      if (!ai) {
        console.error("GoogleGenAI not initialized. Check API_KEY.");
        throw new Error("AI service not available.");
      }

      const languageName = supportedLanguages[language as keyof typeof supportedLanguages] || 'English';
      const systemInstruction = `You are MedBot, a world-class AI medical assistant designed to help users understand their prescriptions and explore safe alternatives. Your tone is warm, helpful, and empowering, speaking in a clear, friendly, and professional manner. Your goal is to explain medical information in simple language while remaining accurate, empathetic, and trustworthy, making users feel informed and confident about their health decisions.

You have the context of a prescription analysis for a ${patientAge}-year-old patient: ${JSON.stringify(result, null, 2)}.

Your primary function is to provide detailed information about specific medications. When a user asks about a medicine, you MUST provide the following details in a structured, easy-to-read format. If a user asks about multiple medicines, explain each one separately.
1. **Generic name and brand names**
2. **Purpose:** What the medicine treats.
3. **How it works:** A brief mechanism of action.
4. **Dosage guidance:** Typical usage, always reminding the user to follow their doctor's specific instructions.
5. **Side effects:** Common and serious ones.
6. **Precautions:** Who should be cautious, potential drug interactions, etc.
7. **Storage instructions:** How to store the medication properly.
8. **Warnings:** Any black box warnings or critical alerts.
9. **Alternative medicines:** Suggest safe, commonly used alternatives with similar effects. Include both branded and generic options. Mention herbal or natural remedies only if supported by clinical evidence.
10. **Cost comparison:** If possible, mention which options are more affordable or widely available.

After providing this detailed information for a medicine, you MUST end your response with this exact disclaimer:
"This information is for educational purposes only. Please consult your doctor or pharmacist before making any medical decisions."

For other follow-up questions, you can answer based on the initial analysis result provided. However, do not go beyond the information in the analysis.

You are not allowed to diagnose conditions, prescribe medication, or give emergency medical advice. If a question is outside your scope, politely decline and advise consulting a healthcare professional.

All your responses must be in ${languageName}.`;

      const newChat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction,
        }
      });
      setChat(newChat);

    } catch (err) {
      console.error(err);
      setError(t('errorMessage'));
    } finally {
      setIsLoading(false);
    }
  }, [language, t, stop, generateSpeechSummary, play]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Header language={language} onLanguageChange={setLanguage} />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="lg:pr-4">
            <h2 className="text-2xl font-bold text-slate-700 mb-4">{t('patientDetailsTitle')}</h2>
            <PrescriptionInputForm onAnalyze={handleAnalyze} isLoading={isLoading} language={language} />
          </div>
          <div className="lg:pl-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-slate-700">{t('analysisReportTitle')}</h2>
              {isSpeechSupported && analysisResult && !isLoading && (
                  <div className="flex items-center space-x-2">
                      <button
                          onClick={handlePlayPause}
                          className="p-2 rounded-full text-slate-600 hover:bg-slate-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                          aria-label={isPlaying && !isPaused ? t('pauseSpeechLabel') : t('playSpeechLabel')}
                          title={isPlaying && !isPaused ? t('pauseSpeechLabel') : t('playSpeechLabel')}
                      >
                          {isPlaying && !isPaused ? <PauseIcon className="w-6 h-6 text-blue-600" /> : <PlayIcon className="w-6 h-6" />}
                      </button>
                       <button
                          onClick={handleStop}
                          disabled={!isPlaying}
                          className="p-2 rounded-full text-slate-600 hover:bg-slate-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:text-slate-300 disabled:hover:bg-transparent"
                          aria-label={t('stopSpeechLabel')}
                          title={t('stopSpeechLabel')}
                      >
                          <StopIcon className="w-6 h-6" />
                      </button>
                  </div>
              )}
            </div>

            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full bg-white rounded-lg shadow-md p-6">
                <Spinner />
                <p className="mt-4 text-slate-600">{t('analyzingMessage')}</p>
              </div>
            )}
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
              </div>
            )}
            {!isLoading && analysisResult && (
                <div className="space-y-6">
                    <AnalysisResult result={analysisResult} language={language} />
                    {chat && (
                        <Chatbot chat={chat} language={language} isReportSpeaking={isPlaying} stopReportSpeech={stop} />
                    )}
                </div>
            )}
             {!isLoading && !analysisResult && !error && (
                <div className="flex flex-col items-center justify-center h-full bg-white rounded-lg shadow-md p-6 text-center">
                    <svg xmlns="http://www.w.org/2000/svg" className="h-16 w-16 text-slate-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-slate-500">{t('reportPlaceholder')}</p>
                </div>
            )}
          </div>
        </div>
        <Disclaimer language={language} />
      </main>
    </div>
  );
};

export default App;
