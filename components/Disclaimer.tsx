import React from 'react';
import { AlertTriangleIcon } from './icons';
import { useTranslations } from '../hooks/useTranslations';

interface DisclaimerProps {
    language: string;
}

export const Disclaimer: React.FC<DisclaimerProps> = ({ language }) => {
  const t = useTranslations(language);

  return (
    <div className="mt-12 p-4 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 rounded-r-lg">
      <div className="flex">
        <div className="py-1">
          <AlertTriangleIcon className="h-6 w-6 text-yellow-500 mr-4" />
        </div>
        <div>
          <p className="font-bold">{t('disclaimerTitle')}</p>
          <p className="text-sm">
            {t('disclaimerText')}
          </p>
        </div>
      </div>
    </div>
  );
};
