import React, { useState, useRef, useEffect } from 'react';
import { UploadIcon, TextIcon, PdfIcon, MicrophoneIcon } from './icons';
import { useTranslations } from '../hooks/useTranslations';

interface PrescriptionInputFormProps {
  onAnalyze: (patientAge: number, prescriptionText: string, prescriptionImage: File | null) => void;
  isLoading: boolean;
  language: string;
}

// Utility function to resize an image file
const resizeImage = (file: File, maxWidth: number, maxHeight: number): Promise<File> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(img.src); // Clean up object URL
      let { width, height } = img;

      if (width <= maxWidth && height <= maxHeight) {
        return resolve(file); // No resize needed
      }

      if (width > height) {
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        return reject(new Error('Could not get canvas context'));
      }
      ctx.drawImage(img, 0, 0, width, height);
      
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const resizedFile = new File([blob], file.name, {
              type: file.type,
              lastModified: Date.now(),
            });
            resolve(resizedFile);
          } else {
            reject(new Error('Canvas to Blob conversion failed'));
          }
        },
        file.type,
        0.9 // Image quality
      );
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(img.src);
      reject(err);
    };
  });
};

export const PrescriptionInputForm: React.FC<PrescriptionInputFormProps> = ({ onAnalyze, isLoading, language }) => {
  const t = useTranslations(language);
  const [patientAge, setPatientAge] = useState<string>('');
  const [prescriptionText, setPrescriptionText] = useState<string>('');
  const [prescriptionImage, setPrescriptionImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [inputType, setInputType] = useState<'text' | 'image'>('text');
  const [isListening, setIsListening] = useState<boolean>(false);
  const recognitionRef = useRef<any | null>(null);

  // Effect to handle cleanup
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const handleToggleListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(t('voiceUnsupported'));
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.interimResults = false;
    recognition.continuous = false;
    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'network') {
        alert(t('voiceNetworkError'));
      } else if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        alert(t('voicePermissionError'));
      }
      // 'no-speech' and 'aborted' are handled gracefully by just stopping.
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setPrescriptionText(prevText => prevText ? `${prevText} ${transcript}`.trim() : transcript);
    };

    recognition.start();
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setPrescriptionImage(file);
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else if (file.type === 'application/pdf') {
        setImagePreview(file.name); // Store filename for PDF
      } else {
        alert('Unsupported file type. Please upload an image or a PDF.');
        setPrescriptionImage(null);
        setImagePreview(null);
      }
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (patientAge && (prescriptionText.trim() || prescriptionImage)) {
      let fileToAnalyze = prescriptionImage;

      if (prescriptionImage && prescriptionImage.type.startsWith('image/')) {
        try {
          fileToAnalyze = await resizeImage(prescriptionImage, 2048, 2048);
        } catch (error) {
          console.error("Could not resize image, sending original.", error);
        }
      }
      onAnalyze(Number(patientAge), prescriptionText, fileToAnalyze);
    } else {
      alert(t('alertMessage'));
    }
  };
  
  const isPdf = prescriptionImage?.type === 'application/pdf';

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-6">
      <div>
        <label htmlFor="patientAge" className="block text-sm font-medium text-slate-700 mb-1">
          {t('patientAgeLabel')}
        </label>
        <input
          type="number"
          id="patientAge"
          value={patientAge}
          onChange={(e) => setPatientAge(e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 bg-white text-slate-800 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 placeholder-slate-400"
          placeholder={t('patientAgePlaceholder')}
          required
          min="0"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">{t('inputMethodLabel')}</label>
        <div className="flex rounded-md shadow-sm">
          <button type="button" onClick={() => setInputType('text')} className={`relative inline-flex items-center px-4 py-2 rounded-l-md border text-sm font-medium focus:z-10 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${inputType === 'text' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}`}>
            <TextIcon className="w-5 h-5 mr-2" />
            {t('textButton')}
          </button>
          <button type="button" onClick={() => setInputType('image')} className={`-ml-px relative inline-flex items-center px-4 py-2 rounded-r-md border text-sm font-medium focus:z-10 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${inputType === 'image' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}`}>
             <UploadIcon className="w-5 h-5 mr-2" />
            {t('imageUploadButton')}
          </button>
        </div>
      </div>
      
      {inputType === 'text' && (
        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="prescriptionText" className="block text-sm font-medium text-slate-700">
              {t('prescriptionTextLabel')}
            </label>
            <button
              type="button"
              onClick={handleToggleListening}
              title={t('toggleVoiceInput')}
              className={`p-1 rounded-full transition-colors duration-200 ${isListening ? 'bg-red-100 text-red-600 animate-pulse' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'}`}
              aria-label={isListening ? "Stop listening" : "Start listening"}
            >
              <MicrophoneIcon className="w-5 h-5" />
            </button>
          </div>
          <textarea
            id="prescriptionText"
            rows={6}
            value={prescriptionText}
            onChange={(e) => setPrescriptionText(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 bg-white text-slate-800 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 placeholder-slate-400"
            placeholder={isListening ? t('listening') : t('prescriptionTextPlaceholder')}
          />
        </div>
      )}

      {inputType === 'image' && (
        <div>
          <label htmlFor="prescriptionImage" className="block text-sm font-medium text-slate-700 mb-1">
            {t('uploadImageLabel')}
          </label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              {imagePreview ? (
                isPdf ? (
                  <div className="flex flex-col items-center justify-center text-slate-600 py-4">
                    <PdfIcon className="mx-auto h-12 w-12 text-slate-400" />
                    <p className="mt-2 text-sm font-medium">{t('pdfPreviewText')}</p>
                    <p className="text-xs break-all">{imagePreview}</p>
                  </div>
                ) : (
                  <img src={imagePreview} alt="Prescription preview" className="mx-auto h-32 w-auto object-contain rounded-md" />
                )
              ) : (
                <>
                  <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28m0 0l-8 8m8-8l-8-8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex justify-center text-sm text-slate-600">
                    <label htmlFor="prescriptionImage" className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500 px-1">
                      <span>{t('uploadFilePrompt')}</span>
                      <input id="prescriptionImage" name="prescriptionImage" type="file" className="sr-only" onChange={handleImageChange} accept="image/png, image/jpeg, application/pdf" />
                    </label>
                    <p className="pl-1">{t('dragDropPrompt')}</p>
                  </div>
                  <p className="text-xs text-slate-500">{t('fileTypesPrompt')}</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={isLoading || !(patientAge && (prescriptionText.trim() || prescriptionImage))}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed"
        >
          {isLoading ? t('analyzingButton') : t('analyzeButton')}
        </button>
      </div>
    </form>
  );
};