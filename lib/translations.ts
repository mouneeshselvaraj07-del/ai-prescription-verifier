import type { Translations } from '../types';

export const supportedLanguages = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  hi: 'हिन्दी',
  ta: 'தமிழ்',
};

export const translations: Translations = {
  // App Title
  appTitle: {
    en: 'AI Prescription Verifier',
    es: 'Verificador de Recetas con IA',
    fr: 'Vérificateur d\'Ordonnances IA',
    hi: 'एआई प्रिस्क्रिप्शन वेरिफायर',
    ta: 'AI மருந்துச்சீட்டு சரிபார்ப்பவர்',
  },
  // App Component
  patientDetailsTitle: {
    en: 'Patient & Prescription Details',
    es: 'Detalles del Paciente y la Receta',
    fr: 'Détails du Patient et de l\'Ordonnance',
    hi: 'रोगी और प्रिस्क्रिप्शन विवरण',
    ta: 'நோயாளி மற்றும் மருந்துச்சீட்டு விவரங்கள்',
  },
  analysisReportTitle: {
    en: 'Analysis Report',
    es: 'Informe de Análisis',
    fr: 'Rapport d\'Analyse',
    hi: 'विश्लेषण रिपोर्ट',
    ta: 'பகுப்பாய்வு அறிக்கை',
  },
  analyzingMessage: {
    en: 'Analyzing prescription, please wait...',
    es: 'Analizando la receta, por favor espere...',
    fr: 'Analyse de l\'ordonnance en cours, veuillez patienter...',
    hi: 'प्रिस्क्रिप्शन का विश्लेषण हो रहा है, कृपया प्रतीक्षा करें...',
    ta: 'மருந்துச்சீட்டு பகுப்பாய்வு செய்யப்படுகிறது, ದಯವಿಟ್ಟು ನಿರೀಕ್ಷಿಸಿ...',
  },
  errorMessage: {
    en: 'An error occurred while analyzing the prescription. Please check the console for details and ensure your API key is configured correctly.',
    es: 'Ocurrió un error al analizar la receta. Revise la consola para más detalles y asegúrese de que su clave de API esté configurada correctamente.',
    fr: 'Une erreur s\'est produite lors de l\'analyse de l\'ordonnance. Veuillez vérifier la console pour plus de détails et vous assurer que votre clé API est correctement configurée.',
    hi: 'प्रिस्क्रिप्शन का विश्लेषण करते समय एक त्रुटि हुई। कृपया विवरण के लिए कंसोल देखें और सुनिश्चित करें कि आपकी एपीआई कुंजी सही ढंग से कॉन्फ़िगर की गई है।',
    ta: 'மருந்துச்சீட்டைப் பகுப்பாய்வு செய்யும் போது ஒரு பிழை ஏற்பட்டது. விவரங்களுக்கு கன்சோலைச் சரிபார்த்து, உங்கள் ஏபிஐ விசை சரியாக உள்ளமைக்கப்பட்டுள்ளதா என்பதை உறுதிப்படுத்தவும்.',
  },
  reportPlaceholder: {
    en: 'Your analysis report will appear here once you submit the prescription details.',
    es: 'Su informe de análisis aparecerá aquí una vez que envíe los detalles de la receta.',
    fr: 'Votre rapport d\'analyse apparaîtra ici une vez que vous aurez soumis les détails de l\'ordonnance.',
    hi: 'आपके प्रिस्क्रिप्शन विवरण जमा करने के बाद आपकी विश्लेषण रिपोर्ट यहां दिखाई देगी।',
    ta: 'மருந்துச்சீட்டு விவரங்களைச் சமர்ப்பித்தவுடன் உங்கள் பகுப்பாய்வு அறிக்கை இங்கே தோன்றும்.',
  },
  playSpeechLabel: {
    en: 'Play summary',
    es: 'Reproducir resumen',
    fr: 'Lire le résumé',
    hi: 'सारांश चलाएं',
    ta: 'சுருக்கத்தை இயக்கு',
  },
  pauseSpeechLabel: {
    en: 'Pause summary',
    es: 'Pausar resumen',
    fr: 'Mettre le résumé en pause',
    hi: 'सारांश रोकें',
    ta: 'சுருக்கத்தை இடைநிறுத்து',
  },
  stopSpeechLabel: {
    en: 'Stop reading',
    es: 'Dejar de leer',
    fr: 'Arrêter la lecture',
    hi: 'पढ़ना बंद करो',
    ta: 'படிப்பதை நிறுத்து',
  },
  // PrescriptionInputForm Component
  patientAgeLabel: { en: 'Patient Age', es: 'Edad del Paciente', fr: 'Âge du Patient', hi: 'रोगी की उम्र', ta: 'நோயாளியின் வயது' },
  patientAgePlaceholder: { en: 'e.g., 45', es: 'ej., 45', fr: 'ex., 45', hi: 'उदा., 45', ta: 'எ.கா., 45' },
  inputMethodLabel: { en: 'Prescription Input Method', es: 'Método de Entrada de la Receta', fr: 'Méthode de Saisie de l\'Ordonnance', hi: 'प्रिस्क्रिप्शन इनपुट विधि', ta: 'மருந்துச்சீட்டு உள்ளீட்டு முறை' },
  textButton: { en: 'Text', es: 'Texto', fr: 'Texte', hi: 'टेक्स्ट', ta: 'உரை' },
  imageUploadButton: { en: 'Image Upload', es: 'Subir Imagen', fr: 'Télécharger une Image', hi: 'छवि अपलोड', ta: 'படப் பதிவேற்றம்' },
  prescriptionTextLabel: { en: 'Prescription Text', es: 'Texto de la Receta', fr: 'Texte de l\'Ordonnance', hi: 'प्रिस्क्रिप्शन टेक्स्ट', ta: 'மருந்துச்சீட்டு உரை' },
  prescriptionTextPlaceholder: {
    en: 'e.g., Amoxicillin 500mg - 1 capsule every 8 hours for 7 days\nIbuprofen 200mg - 1 tablet as needed for pain',
    es: 'ej., Amoxicilina 500mg - 1 cápsula cada 8 horas por 7 días\nIbuprofeno 200mg - 1 tableta según sea necesario para el dolor',
    fr: 'ex., Amoxicilline 500mg - 1 gélule toutes les 8 heures pendant 7 jours\nIbuprofène 200mg - 1 comprimé au besoin pour la douleur',
    hi: 'उदा., एमोक्सिसिलिन 500 मिलीग्राम - 1 कैप्सूल हर 8 घंटे में 7 दिनों के लिए\nइबुप्रोफेन 200 मिलीग्राम - दर्द के लिए आवश्यकतानुसार 1 टैबलेट',
    ta: 'எ.கா., அமோக்ஸிசிலின் 500 மிகி - 7 நாட்களுக்கு 8 மணி நேரத்திற்கு 1 காப்ஸ்யூல்\nஇப்யூபுரூஃபன் 200 மிகி - வலிக்குத் தேவைப்படும்போது 1 மாத்திரை',
  },
  uploadImageLabel: { en: 'Upload Prescription Image', es: 'Subir Imagen de la Receta', fr: 'Télécharger l\'Image de l\'Ordonnance', hi: 'प्रिस्क्रिप्शन छवि अपलोड करें', ta: 'மருந்துச்சீட்டுப் படத்தைப் பதிவேற்றவும்' },
  uploadFilePrompt: { en: 'Upload a file', es: 'Subir un archivo', fr: 'Télécharger un fichier', hi: 'फ़ाइल अपलोड करें', ta: 'ஒரு கோப்பைப் பதிவேற்றவும்' },
  dragDropPrompt: { en: 'or drag and drop', es: 'o arrastrar y soltar', fr: 'ou glisser-déposer', hi: 'या खींचें और छोड़ें', ta: 'அல்லது இழுத்து விடவும்' },
  fileTypesPrompt: { en: 'Images (PNG, JPG) & PDF files are supported', es: 'Se admiten imágenes (PNG, JPG) y archivos PDF', fr: 'Images (PNG, JPG) et fichiers PDF pris en charge', hi: 'छवियाँ (पीएनजी, जेपीजी) और पीडीएफ फाइलें समर्थित हैं', ta: 'படங்கள் (PNG, JPG) & PDF கோப்புகள் ஆதரிக்கப்படுகின்றன' },
  analyzeButton: { en: 'Analyze Prescription', es: 'Analizar Receta', fr: 'Analyser l\'Ordonnance', hi: 'प्रिस्क्रिप्शन का विश्लेषण करें', ta: 'மருந்துச்சீட்டைப் பகுப்பாய்வு செய்' },
  analyzingButton: { en: 'Analyzing...', es: 'Analizando...', fr: 'Analyse en cours...', hi: 'विश्लेषण हो रहा है...', ta: 'பகுப்பாய்வு செய்கிறது...' },
  alertMessage: { en: 'Please enter patient age and provide a prescription.', es: 'Por favor, ingrese la edad del paciente y proporcione una receta.', fr: 'Veuillez saisir l\'âge du patient et fournir une ordonnance.', hi: 'कृपया रोगी की उम्र दर्ज करें और एक प्रिस्क्रिप्शन प्रदान करें।', ta: 'தயவுசெய்து நோயாளியின் வயதை உள்ளிட்டு ஒரு மருந்துச்சீட்டை வழங்கவும்.' },
  pdfPreviewText: {
    en: 'Selected PDF:',
    es: 'PDF seleccionado:',
    fr: 'PDF sélectionné :',
    hi: 'चयनित पीडीएफ:',
    ta: 'தேர்ந்தெடுக்கப்பட்ட PDF:'
  },
  toggleVoiceInput: {
    en: 'Toggle Voice Input',
    es: 'Activar/Desactivar Entrada de Voz',
    fr: 'Activer/Désactiver la Saisie Vocale',
    hi: 'वॉयस इनपुट टॉगल करें',
    ta: 'குரல் உள்ளீட்டை நிலைமாற்று'
  },
  voiceUnsupported: {
    en: 'Voice input is not supported by your browser.',
    es: 'La entrada de voz no es compatible con su navegador.',
    fr: 'La saisie vocale n\'est pas prise en charge par votre navigateur.',
    hi: 'आपके ब्राउज़र द्वारा वॉयस इनपुट समर्थित नहीं है।',
    ta: 'உங்கள் உலாவியால் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை.'
  },
  listening: {
    en: 'Listening...',
    es: 'Escuchando...',
    fr: 'Écoute en cours...',
    hi: 'सुन रहा है...',
    ta: 'கேட்கிறது...'
  },
  voiceNetworkError: {
    en: 'Voice input failed due to a network issue. Please check your connection and try again.',
    es: 'La entrada de voz falló debido a un problema de red. Por favor, verifique su conexión e intente de nuevo.',
    fr: 'La saisie vocale a échoué en raison d\'un problème de réseau. Veuillez vérifier votre connexion et réessayer.',
    hi: 'नेटवर्क समस्या के कारण वॉयस इनपुट विफल हो गया। कृपया अपना कनेक्शन जांचें और पुनः प्रयास करें।',
    ta: 'நெட்வொர்க் சிக்கல் காரணமாக குரல் உள்ளீடு தோல்வியடைந்தது. உங்கள் இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
  },
  voicePermissionError: {
    en: 'Voice input is disabled. Please allow microphone access in your browser settings to use this feature.',
    es: 'La entrada de voz está deshabilitada. Por favor, permita el acceso al micrófono en la configuración de su navegador para usar esta función.',
    fr: 'La saisie vocale est désactivée. Veuillez autoriser l\'accès au microphone dans les paramètres de votre navigateur pour utiliser cette fonctionnalité.',
    hi: 'वॉयस इनपुट अक्षम है। कृपया इस सुविधा का उपयोग करने के लिए अपने ब्राउज़र सेटिंग्स में माइक्रोफ़ोन एक्सेस की अनुमति दें।',
    ta: 'குரல் உள்ளீடு முடக்கப்பட்டுள்ளது. இந்த அம்சத்தைப் பயன்படுத்த உங்கள் உலாவி அமைப்புகளில் மைக்ரோஃபோன் அணுகலை அனுமதிக்கவும்.',
  },
  // AnalysisResult Component
  extractedMedicationTitle: { en: 'Extracted Medication', es: 'Medicamento Extraído', fr: 'Médicament Extrait', hi: 'निकाली गई दवा', ta: 'பிரித்தெடுக்கப்பட்ட மருந்து' },
  dosageHeader: { en: 'Dosage:', es: 'Dosis:', fr: 'Dosage :', hi: 'खुराक:', ta: 'மருந்தளவு:' },
  frequencyHeader: { en: 'Frequency:', es: 'Frecuencia:', fr: 'Fréquence :', hi: 'आवृत्ति:', ta: 'அதிர்வெண்:' },
  noMedicationExtracted: { en: 'No medication information could be extracted.', es: 'No se pudo extraer información de medicamentos.', fr: 'Aucune information sur les médicaments n\'a pu être extraite.', hi: 'कोई दवा जानकारी नहीं निकाली जा सकी।', ta: 'மருந்துத் தகவல் எதையும் பிரித்தெடுக்க முடியவில்லை.' },
  interactionAnalysisTitle: { en: 'Drug Interaction Analysis', es: 'Análisis de Interacción de Medicamentos', fr: 'Analyse des Interactions Médicamenteuses', hi: 'दवा परस्पर क्रिया विश्लेषण', ta: 'மருந்து தொடர்பு பகுப்பாய்வு' },
  riskDetected: { en: 'Risk Detected', es: 'Riesgo Detectado', fr: 'Risque Détecté', hi: 'जोखिम का पता चला', ta: 'ஆபத்து கண்டறியப்பட்டது' },
  dosageCheckTitle: { en: 'Dosage Check', es: 'Verificación de Dosis', fr: 'Vérification du Dosage', hi: 'खुराक जांच', ta: 'மருந்தளவு சரிபார்ப்பு' },
  noDosageAnalysis: { en: 'Dosage analysis could not be performed.', es: 'No se pudo realizar el análisis de la dosis.', fr: 'L\'analyse du dosage n\'a pas pu être effectuée.', hi: 'खुराक का विश्लेषण नहीं किया जा सका।', ta: 'மருந்தளவு பகுப்பாய்வு செய்ய முடியவில்லை.' },
  alternativeSuggestionsTitle: { en: 'Alternative Suggestions', es: 'Sugerencias Alternativas', fr: 'Suggestions Alternatives', hi: 'वैकल्पिक सुझाव', ta: 'மாற்றுப் பரிந்துரைகள்' },
  // Disclaimer Component
  disclaimerTitle: { en: 'Important Disclaimer', es: 'Aviso Importante', fr: 'Avis Important', hi: 'महत्वपूर्ण अस्वीकरण', ta: 'முக்கிய மறுப்பு' },
  disclaimerText: {
    en: 'This tool is powered by AI and is for informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.',
    es: 'Esta herramienta funciona con IA y es solo para fines informativos. No sustituye el consejo, diagnóstico o tratamiento médico profesional. Siempre busque el consejo de su médico u otro proveedor de salud calificado con cualquier pregunta que pueda tener sobre una condición médica.',
    fr: 'Cet outil est alimenté par l\'IA et est uniquement à des fins d\'information. Il ne remplace pas un avis médical professionnel, un diagnostic ou un traitement. Demandez toujours l\'avis de votre médecin ou d\'un autre professionnel de la santé qualifié pour toute question que vous pourriez avoir concernant une condition médicale.',
    hi: 'यह उपकरण एआई द्वारा संचालित है और केवल सूचनात्मक उद्देश्यों के लिए है। यह पेशेवर चिकित्सा सलाह, निदान या उपचार का विकल्प नहीं है। किसी भी चिकित्सा स्थिति के बारे में आपके किसी भी प्रश्न के लिए हमेशा अपने चिकित्सक या अन्य योग्य स्वास्थ्य प्रदाता की सलाह लें।',
    ta: 'இந்தக் கருவி AI மூலம் இயக்கப்படுகிறது மற்றும் தகவல் நோக்கங்களுக்காக மட்டுமே. இது தொழில்முறை மருத்துவ ஆலோசனை, நோய் கண்டறிதல் அல்லது சிகிச்சைக்கு மாற்றாகாது. மருத்துவ நிலை குறித்து உங்களுக்கு ஏதேனும் கேள்விகள் இருந்தால் எப்போதும் உங்கள் மருத்துவர் அல்லது பிற தகுதிவாய்ந்த சுகாதார வழங்குநரின் ஆலோசனையைப் பெறவும்.',
  },
  // Enums for AnalysisResult
  riskNone: { en: 'None', es: 'Ninguno', fr: 'Aucun', hi: 'कोई नहीं', ta: 'இல்லை' },
  riskLow: { en: 'Low', es: 'Bajo', fr: 'Faible', hi: 'कम', ta: 'குறைந்த' },
  riskModerate: { en: 'Moderate', es: 'Moderado', fr: 'Modéré', hi: 'मध्यम', ta: 'மிதமான' },
  riskHigh: { en: 'High', es: 'Alto', fr: 'Élevé', hi: 'उच्च', ta: 'அதிக' },
  riskUnknown: { en: 'Unknown', es: 'Desconocido', fr: 'Inconnu', hi: 'अज्ञात', ta: 'தெரியவில்லை' },
  
  statusAppropriate: { en: 'Appropriate', es: 'Apropiado', fr: 'Approprié', hi: 'उपयुक्त', ta: 'பொருத்தமானது' },
  statusHigh: { en: 'High', es: 'Alto', fr: 'Élevé', hi: 'उच्च', ta: 'அதிக' },
  statusLow: { en: 'Low', es: 'Bajo', fr: 'Faible', hi: 'कम', ta: 'குறைந்த' },
  statusConsult: { en: 'Consult Specialist', es: 'Consultar Especialista', fr: 'Consulter un Spécialiste', hi: 'विशेषज्ञ से परामर्श करें', ta: 'நிபுணரை அணுகவும்' },
  statusUnknown: { en: 'Unknown', es: 'Desconocido', fr: 'Inconnu', hi: 'अज्ञात', ta: 'தெரியவில்லை' },

  // TTS Summary
  ttsSummaryIntro: {
    en: 'Here is a summary of the analysis report.',
    es: 'Aquí tiene un resumen del informe de análisis.',
    fr: "Voici un résumé du rapport d'analyse.",
    hi: 'विश्लेषण रिपोर्ट का सारांश यहाँ दिया गया है।',
    ta: 'பகுப்பாய்வு அறிக்கையின் சுருக்கம் இங்கே.',
  },
  ttsExtractedDrugs: {
    en: '{count} medications were identified: {drugNames}.',
    es: 'Se identificaron {count} medicamentos: {drugNames}.',
    fr: '{count} médicaments ont été identifiés : {drugNames}.',
    hi: '{count} दवाओं की पहचान की गई: {drugNames}।',
    ta: '{count} மருந்துகள் அடையாளம் காணப்பட்டன: {drugNames}.',
  },
  ttsInteractionRisk: {
    en: 'The potential drug interaction risk level is {riskLevel}.',
    es: 'El nivel de riesgo de interacción farmacológica potencial es {riskLevel}.',
    fr: "Le niveau de risque d'interaction médicamenteuse potentielle est {riskLevel}.",
    hi: 'संभावित दवा परस्पर क्रिया का जोखिम स्तर {riskLevel} है।',
    ta: 'சாத்தியமான மருந்து தொடர்பு ஆபத்து நிலை {riskLevel} ஆகும்.',
  },
  ttsDosageChecks: {
    en: 'There are {count} potential dosage issues that require attention.',
    es: 'Hay {count} posibles problemas de dosificación que requieren atención.',
    fr: 'Il y a {count} problèmes de dosage potentiels qui nécessitent une attention.',
    hi: '{count} संभावित खुराक संबंधी समस्याएं हैं जिन पर ध्यान देने की आवश्यकता है।',
    ta: '{count} சாத்தியமான மருந்தளவு சிக்கல்கள் கவனம் தேவை.',
  },
  ttsNoIssues: {
    en: 'No significant interactions or dosage issues were found.',
    es: 'No se encontraron interacciones significativas ni problemas de dosificación.',
    fr: "Aucune interaction significative ni problème de dosage n'a été trouvé.",
    hi: 'कोई महत्वपूर्ण परस्पर क्रिया या खुराक संबंधी समस्याएं नहीं पाई गईं।',
    ta: 'குறிப்பிடத்தக்க தொடர்புகள் அல்லது மருந்தளவு சிக்கல்கள் எதுவும் காணப்படவில்லை.',
  },
  ttsAlternatives: {
    en: 'Alternative suggestions have been provided in the report.',
    es: 'Se han proporcionado sugerencias alternativas en el informe.',
    fr: 'Des suggestions alternatives ont été fournies dans le rapport.',
    hi: 'रिपोर्ट में वैकल्पिक सुझाव दिए गए हैं।',
    ta: 'அறிக்கையில் மாற்றுப் பரிந்துரைகள் வழங்கப்பட்டுள்ளன.',
  },
  // Chatbot
  chatbotTitle: {
    en: 'AI Assistant',
    es: 'Asistente de IA',
    fr: 'Assistant IA',
    hi: 'एआई सहायक',
    ta: 'AI உதவியாளர்',
  },
  chatbotWelcome: {
    en: 'I have reviewed the analysis. You can ask follow-up questions about the report or ask for detailed information about any of the medications mentioned.',
    es: 'He revisado el análisis. Puede hacer preguntas de seguimiento sobre el informe o solicitar información detallada sobre cualquiera de los medicamentos mencionados.',
    fr: "J'ai examiné l'analyse. Vous pouvez poser des questions de suivi sur le rapport ou demander des informations détaillées sur l'un des médicaments mentionnés.",
    hi: 'मैंने विश्लेषण की समीक्षा कर ली है। आप रिपोर्ट के बारे में अनुवर्ती प्रश्न पूछ सकते हैं या उल्लिखित किसी भी दवा के बारे में विस्तृत जानकारी मांग सकते हैं।',
    ta: 'நான் பகுப்பாய்வை மதிப்பாய்வு செய்துள்ளேன். அறிக்கையைப் பற்றிய பின்தொடர்தல் கேள்விகளை நீங்கள் கேட்கலாம் அல்லது குறிப்பிடப்பட்ட மருந்துகளில் ஏதேனும் ஒன்றைப் பற்றிய விரிவான தகவல்களைக் கேட்கலாம்.',
  },
  chatbotPlaceholder: {
    en: 'Ask a follow-up question...',
    es: 'Haga una pregunta de seguimiento...',
    fr: 'Posez une question de suivi...',
    hi: 'एक अनुवर्ती प्रश्न पूछें...',
    ta: 'ஒரு பின்தொடர் கேள்வியைக் கேளுங்கள்...',
  },
  chatbotToggleVoiceInput: {
    en: 'Toggle Voice Input',
    es: 'Activar/Desactivar Entrada de Voz',
    fr: 'Activer/Désactiver la Saisie Vocale',
    hi: 'वॉयस इनपुट टॉगल करें',
    ta: 'குரல் உள்ளீட்டை நிலைமாற்று'
  },
  chatbotListening: {
    en: 'Listening...',
    es: 'Escuchando...',
    fr: 'Écoute en cours...',
    hi: 'सुन रहा है...',
    ta: 'கேட்கிறது...'
  },
  playMessageLabel: {
    en: 'Play message',
    es: 'Reproducir mensaje',
    fr: 'Lire le message',
    hi: 'संदेश चलाएं',
    ta: 'செய்தியை இயக்கு',
  },
  pauseMessageLabel: {
    en: 'Pause message',
    es: 'Pausar mensaje',
    fr: 'Mettre le message en pause',
    hi: 'संदेश रोकें',
    ta: 'செய்தியை இடைநிறுத்து',
  },
  stopMessageLabel: {
    en: 'Stop message',
    es: 'Detener mensaje',
    fr: 'Arrêter le message',
    hi: 'संदेश बंद करें',
    ta: 'செய்தியை நிறுத்து',
  },
};