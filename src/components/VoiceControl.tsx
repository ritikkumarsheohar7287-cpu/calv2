import React from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff } from 'lucide-react';

interface VoiceControlProps {
  isListening: boolean;
  isSupported: boolean;
  onToggle: () => void;
}

const VoiceControl: React.FC<VoiceControlProps> = ({ isListening, isSupported, onToggle }) => {
  if (!isSupported) {
    return null;
  }

  return (
    <motion.button
      onClick={onToggle}
      className={`
        relative p-4 md:p-5 rounded-2xl
        ${isListening 
          ? 'bg-gradient-to-br from-red-500/30 to-red-600/30 border-red-500/50' 
          : 'bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-500/30'
        }
        border backdrop-blur-sm
        transition-all duration-300
      `}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        boxShadow: isListening 
          ? ['0 0 20px rgba(239, 68, 68, 0.5)', '0 0 40px rgba(239, 68, 68, 0.3)', '0 0 20px rgba(239, 68, 68, 0.5)']
          : '0 0 20px rgba(59, 130, 246, 0.3)'
      }}
      transition={{
        boxShadow: { repeat: isListening ? Infinity : 0, duration: 1.5 }
      }}
    >
      {isListening ? (
        <>
          <Mic className="w-6 h-6 md:w-7 md:h-7 text-red-400" />
          <motion.div
            className="absolute inset-0 rounded-2xl border-2 border-red-400"
            animate={{ scale: [1, 1.2, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        </>
      ) : (
        <MicOff className="w-6 h-6 md:w-7 md:h-7 text-blue-400" />
      )}
      
      {isListening && (
        <motion.div
          className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 text-xs text-red-400 whitespace-nowrap"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Listening...
        </motion.div>
      )}
    </motion.button>
  );
};

export default VoiceControl;
