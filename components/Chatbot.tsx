import React, { useState, useEffect, useRef } from 'react';
import type { Chat } from '@google/ai/generativelanguage';
import { useTranslations } from '../hooks/useTranslations';
import type { ChatMessage } from '../types';
import { SendIcon, BotIcon, PlayIcon, PauseIcon, StopIcon, MicrophoneIcon } from './icons';
import { Spinner } from './Spinner';
import { useTextToSpeech } from '../hooks/useTextToSpeech';

interface ChatbotProps {
  chat: Chat;
  language: string;
  isReportSpeaking: boolean;
  stopReportSpeech: () => void;
}

export const Chatbot: React.FC<ChatbotProps> = ({ chat, language, isReportSpeaking, stopReportSpeech }) => {
  const t = useTranslations(language);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const recognitionRef = useRef<any | null>(null);
  const [currentlyPlayingMessageId, setCurrentlyPlayingMessageId] = useState<string | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  
  const { 
    isPlaying: isChatSpeechPlaying, 
    isPaused: isChatSpeechPaused, 
    play: playChatSpeech, 
    pause: pauseChatSpeech, 
    stop: stopChatSpeech,
    isSupported: isSpeechSupported
  } = useTextToSpeech();

  // Add initial welcome message
  useEffect(() => {
    setMessages([{ id: `model-${Date.now()}`, role: 'model', text: t('chatbotWelcome') }]);
  }, [t]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);
  
  // Stop chatbot speech if report starts speaking
  useEffect(() => {
    if (isReportSpeaking && isChatSpeechPlaying) {
      stopChatSpeech();
      setCurrentlyPlayingMessageId(null);
    }
  }, [isReportSpeaking, isChatSpeechPlaying, stopChatSpeech]);
  
  // Effect to handle cleanup of speech recognition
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
      setInput(prevText => prevText ? `${prevText} ${transcript}`.trim() : transcript);
    };

    recognition.start();
  };


  const handlePlayPause = (message: ChatMessage) => {
    if (currentlyPlayingMessageId === message.id) {
      if (isChatSpeechPlaying && !isChatSpeechPaused) {
        pauseChatSpeech();
      } else {
        stopChatSpeech(); // Stop and restart if paused for simplicity
        playChatSpeech(message.text, language, () => setCurrentlyPlayingMessageId(null));
      }
    } else {
      stopReportSpeech(); // Stop the main report if it's playing
      setCurrentlyPlayingMessageId(message.id);
      playChatSpeech(message.text, language, () => setCurrentlyPlayingMessageId(null));
    }
  };

  const handleStop = () => {
    stopChatSpeech();
    setCurrentlyPlayingMessageId(null);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    stopReportSpeech();
    stopChatSpeech();
    setCurrentlyPlayingMessageId(null);

    const userMessage: ChatMessage = { id: `user-${Date.now()}`, role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    const messageToSend = input;
    setInput('');
    setIsLoading(true);

    try {
      const stream = await chat.sendMessageStream({ message: messageToSend });
      
      let modelResponse = '';
      const modelMessageId = `model-${Date.now()}`;
      setMessages(prev => [...prev, { id: modelMessageId, role: 'model', text: '' }]);

      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          const messageToUpdate = newMessages.find(m => m.id === modelMessageId);
          if(messageToUpdate) {
            messageToUpdate.text = modelResponse;
          }
          return newMessages;
        });
      }

    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: ChatMessage = { id: `model-error-${Date.now()}`, role: 'model', text: t('errorMessage') };
      setMessages(prev => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if(lastMessage.role === 'model' && lastMessage.text === ''){
            newMessages[newMessages.length-1] = errorMessage;
          } else {
            newMessages.push(errorMessage);
          }
          return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-6 bg-white p-5 rounded-lg shadow">
        <div className="flex items-center mb-4">
            <BotIcon className="w-6 h-6 text-blue-500" />
            <h3 className="ml-3 text-lg font-semibold text-slate-800">{t('chatbotTitle')}</h3>
        </div>
        
        <div 
          ref={chatContainerRef}
          className="h-64 overflow-y-auto pr-4 mb-4 border-b border-slate-200 space-y-4"
          aria-live="polite"
        >
            {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col items-start gap-2 ${msg.role === 'user' ? 'items-end' : ''}`}>
                    <div className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        {msg.role === 'model' && (
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center mt-1">
                                <BotIcon className="w-5 h-5 text-slate-600" />
                            </div>
                        )}
                        <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-xl break-words ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-800'}`}>
                            <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                        </div>
                    </div>
                    {isSpeechSupported && msg.role === 'model' && msg.text && (
                        <div className={`flex items-center space-x-2 -mt-1 pl-11`}>
                             <button
                                onClick={() => handlePlayPause(msg)}
                                className="p-1.5 rounded-full text-slate-500 hover:bg-slate-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                                aria-label={currentlyPlayingMessageId === msg.id && isChatSpeechPlaying && !isChatSpeechPaused ? t('pauseMessageLabel') : t('playMessageLabel')}
                                title={currentlyPlayingMessageId === msg.id && isChatSpeechPlaying && !isChatSpeechPaused ? t('pauseMessageLabel') : t('playMessageLabel')}
                            >
                                {currentlyPlayingMessageId === msg.id && isChatSpeechPlaying && !isChatSpeechPaused ? <PauseIcon className="w-4 h-4 text-blue-600" /> : <PlayIcon className="w-4 h-4" />}
                            </button>
                             <button
                                onClick={handleStop}
                                disabled={currentlyPlayingMessageId !== msg.id}
                                className="p-1.5 rounded-full text-slate-500 hover:bg-slate-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-red-500 disabled:text-slate-300 disabled:hover:bg-transparent"
                                aria-label={t('stopMessageLabel')}
                                title={t('stopMessageLabel')}
                            >
                                <StopIcon className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>
            ))}
            {isLoading && (
                 <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                        <BotIcon className="w-5 h-5 text-slate-600" />
                    </div>
                    <div className="px-4 py-3 rounded-xl bg-slate-100 text-slate-800">
                        <Spinner />
                    </div>
                </div>
            )}
        </div>
        
        <form onSubmit={handleSend} className="flex items-center gap-2">
            <div className="relative flex-grow">
              <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isListening ? t('chatbotListening') : t('chatbotPlaceholder')}
                  className="flex-grow w-full px-3 py-2 pr-10 border border-slate-300 bg-white text-slate-800 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 placeholder-slate-400"
                  disabled={isLoading}
                  aria-label={t('chatbotPlaceholder')}
              />
              <button
                type="button"
                onClick={handleToggleListening}
                title={t('chatbotToggleVoiceInput')}
                className={`absolute inset-y-0 right-0 flex items-center pr-3 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 rounded-full ${isListening ? 'text-red-600 animate-pulse' : 'text-slate-500 hover:text-slate-700'}`}
                aria-label={isListening ? "Stop listening" : "Start listening"}
              >
                <MicrophoneIcon className="w-5 h-5" />
              </button>
            </div>
            <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="flex-shrink-0 p-3 rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
                aria-label="Send message"
            >
                <SendIcon className="w-5 h-5" />
            </button>
        </form>
    </div>
  );
};