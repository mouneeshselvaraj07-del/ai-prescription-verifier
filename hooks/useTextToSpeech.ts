import { useState, useCallback, useEffect } from 'react';

export const useTextToSpeech = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const stop = useCallback(() => {
    if (isSupported) {
      // Clear the queue and stop speaking
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setIsPaused(false);
    }
  }, [isSupported]);
  
  // Clean up on unmount by stopping any active speech
  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  const play = useCallback((text: string, lang: string, onEnd?: () => void) => {
    if (!isSupported || !text) return;
    
    stop(); // Stop any currently playing speech before starting a new one

    // For languages that use Latin script, a single utterance is smoother.
    if (['en', 'es', 'fr'].includes(lang)) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.onstart = () => {
          setIsPlaying(true);
          setIsPaused(false);
        };
        utterance.onpause = () => {
          setIsPlaying(true);
          setIsPaused(true);
        };
        utterance.onresume = () => {
          setIsPlaying(true);
          setIsPaused(false);
        };
        utterance.onend = () => {
          setIsPlaying(false);
          setIsPaused(false);
          if (onEnd) onEnd();
        };
        utterance.onerror = (event) => {
          console.error('SpeechSynthesisUtterance.onerror', event.error);
          setIsPlaying(false);
          setIsPaused(false);
        };
        window.speechSynthesis.speak(utterance);
        return;
    }

    // For mixed-language scripts (e.g., Tamil/Hindi with English drug names),
    // split the text into segments and create an utterance for each.
    // This regex splits the string by capturing blocks of Latin characters, numbers, and common punctuation.
    const segments = text.split(/([a-zA-Z0-9][a-zA-Z0-9\s.,'()%-]*)/).filter(s => s.trim().length > 0);

    if (segments.length === 0) return;

    const utterances = segments.map(segment => {
        const utterance = new SpeechSynthesisUtterance(segment);
        
        // A simple heuristic to determine if the segment is English.
        const isEnglish = /^[a-zA-Z0-9]/.test(segment.trim());
        utterance.lang = isEnglish ? 'en-US' : lang;
        
        // Attach common event handlers to every utterance.
        utterance.onpause = () => {
          setIsPlaying(true);
          setIsPaused(true);
        };
        utterance.onresume = () => {
          setIsPlaying(true);
          setIsPaused(false);
        };
        utterance.onerror = (event) => {
          console.error('SpeechSynthesisUtterance.onerror', event.error);
          stop(); // Stop all speech on any error.
        };
        return utterance;
    });

    // Attach special handlers for the start of the first segment and end of the last.
    if (utterances.length > 0) {
        utterances[0].onstart = () => {
          setIsPlaying(true);
          setIsPaused(false);
        };
        utterances[utterances.length - 1].onend = () => {
          setIsPlaying(false);
          setIsPaused(false);
          if (onEnd) onEnd();
        };
    }

    // Queue all utterances to be spoken in order.
    utterances.forEach(u => window.speechSynthesis.speak(u));
    
  }, [isSupported, stop]);

  const pause = useCallback(() => {
    if (isSupported && isPlaying && !isPaused) {
      window.speechSynthesis.pause();
    }
  }, [isSupported, isPlaying, isPaused]);

  const resume = useCallback(() => {
    if (isSupported && isPaused) {
      window.speechSynthesis.resume();
    }
  }, [isSupported, isPaused]);

  return { isPlaying, isPaused, isSupported, play, pause, resume, stop };
};
