import React, { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { VoiceUtils } from '../utils/voice';

interface VoiceButtonProps {
  onVoiceInput: (text: string) => void;
  className?: string;
  language?: string;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({ 
  onVoiceInput, 
  className = '', 
  language = 'en' 
}) => {
  const [isListening, setIsListening] = useState(false);

  const handleVoiceInput = async () => {
    if (!VoiceUtils.isSupported()) {
      alert('Voice input not supported in this browser');
      return;
    }

    setIsListening(true);
    try {
      const result = await VoiceUtils.listen(language);
      onVoiceInput(result);
    } catch (error) {
      console.error('Voice input error:', error);
    } finally {
      setIsListening(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleVoiceInput}
      disabled={isListening}
      className={`flex items-center justify-center p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 ${className}`}
      title="Voice Input"
    >
      {isListening ? (
        <MicOff className="w-5 h-5 animate-pulse" />
      ) : (
        <Mic className="w-5 h-5" />
      )}
    </button>
  );
};