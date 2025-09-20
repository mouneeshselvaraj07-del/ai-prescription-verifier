import React from 'react';
import type { AnalysisResponse, ExtractedDrug, DosageCheck } from '../types';
import { AlertTriangleIcon, CheckCircleIcon, HelpCircleIcon, InfoIcon, PillIcon } from './icons';
import { useTranslations } from '../hooks/useTranslations';

interface AnalysisResultProps {
  result: AnalysisResponse;
  language: string;
}

const getRiskColor = (riskLevel: string) => {
  switch (riskLevel) {
    case 'High': return 'text-red-600 bg-red-100 border-red-500';
    case 'Moderate': return 'text-yellow-600 bg-yellow-100 border-yellow-500';
    case 'Low': return 'text-blue-600 bg-blue-100 border-blue-500';
    case 'None': return 'text-green-600 bg-green-100 border-green-500';
    default: return 'text-slate-600 bg-slate-100 border-slate-500';
  }
};

const getDosageStatusIcon = (status: string) => {
    switch(status) {
        case 'Appropriate': return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
        case 'High':
        case 'Low':
            return <AlertTriangleIcon className="w-5 h-5 text-yellow-500" />;
        case 'Consult Specialist':
            return <AlertTriangleIcon className="w-5 h-5 text-red-500" />;
        default:
            return <HelpCircleIcon className="w-5 h-5 text-slate-400" />;
    }
};

const ResultCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="bg-white p-5 rounded-lg shadow">
        <div className="flex items-center mb-3">
            {icon}
            <h3 className="ml-3 text-lg font-semibold text-slate-800">{title}</h3>
        </div>
        <div className="text-sm text-slate-600 space-y-2">
            {children}
        </div>
    </div>
);


export const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, language }) => {
  const t = useTranslations(language);

  const riskLevelMap: { [key: string]: string } = {
    'None': 'riskNone',
    'Low': 'riskLow',
    'Moderate': 'riskModerate',
    'High': 'riskHigh',
    'Unknown': 'riskUnknown'
  };
  const translatedRiskLevel = t(riskLevelMap[result.interactionAnalysis.riskLevel] || 'riskUnknown');
  
  const dosageStatusMap: { [key: string]: string } = {
      'Appropriate': 'statusAppropriate',
      'High': 'statusHigh',
      'Low': 'statusLow',
      'Consult Specialist': 'statusConsult',
      'Unknown': 'statusUnknown'
  };

  return (
    <div className="space-y-6">
      <ResultCard title={t('extractedMedicationTitle')} icon={<PillIcon className="w-6 h-6 text-blue-500" />}>
        {result.extractedDrugs.length > 0 ? (
          <ul className="divide-y divide-slate-200">
            {result.extractedDrugs.map((drug: ExtractedDrug, index: number) => (
              <li key={index} className="py-3">
                <p className="font-bold text-slate-700">{drug.name}</p>
                <p><strong>{t('dosageHeader')}</strong> {drug.dosage}</p>
                <p><strong>{t('frequencyHeader')}</strong> {drug.frequency}</p>
              </li>
            ))}
          </ul>
        ) : <p>{t('noMedicationExtracted')}</p>}
      </ResultCard>

      <ResultCard title={t('interactionAnalysisTitle')} icon={<AlertTriangleIcon className="w-6 h-6 text-blue-500" />}>
        <div className={`p-3 rounded-md border ${getRiskColor(result.interactionAnalysis.riskLevel)}`}>
            <p className="font-bold text-base">{translatedRiskLevel} {t('riskDetected')}</p>
        </div>
        <p className="mt-2">{result.interactionAnalysis.explanation}</p>
      </ResultCard>
      
      <ResultCard title={t('dosageCheckTitle')} icon={<CheckCircleIcon className="w-6 h-6 text-blue-500" />}>
        {result.dosageChecks.length > 0 ? (
            <ul className="divide-y divide-slate-200">
                {result.dosageChecks.map((check: DosageCheck, index: number) => {
                    const translatedStatus = t(dosageStatusMap[check.status] || 'statusUnknown');
                    return (
                        <li key={index} className="py-3 flex items-start">
                            <div className="flex-shrink-0 mt-1">{getDosageStatusIcon(check.status)}</div>
                            <div className="ml-3">
                                <p className="font-bold text-slate-700">{check.drugName}: <span className="font-medium">{translatedStatus}</span></p>
                                <p>{check.reason}</p>
                            </div>
                        </li>
                    );
                })}
            </ul>
        ) : <p>{t('noDosageAnalysis')}</p>}
      </ResultCard>

      <ResultCard title={t('alternativeSuggestionsTitle')} icon={<InfoIcon className="w-6 h-6 text-blue-500" />}>
        <p>{result.alternativeSuggestions}</p>
      </ResultCard>
    </div>
  );
};
