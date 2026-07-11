import { useState, useEffect, useRef } from 'react';

export function useSpeech(onResult) {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError('Voice search not supported in this browser.');
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = 'en-IN'; // Set to Indian English for better accent matching

    rec.onstart = () => {
      setIsListening(true);
      setError(null);
    };

    rec.onend = () => {
      setIsListening(false);
    };

    rec.onerror = (e) => {
      console.error(e);
      setError(e.error === 'no-speech' ? 'No speech detected.' : 'Error recognizing speech.');
      setIsListening(false);
    };

    rec.onresult = (e) => {
      const resultText = e.results[0][0].transcript;
      if (onResult && resultText) {
        onResult(resultText);
      }
    };

    recognitionRef.current = rec;
  }, [onResult]);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  };

  return {
    isListening,
    error,
    startListening,
    stopListening,
    isSupported: !!(window.SpeechRecognition || window.webkitSpeechRecognition)
  };
}
