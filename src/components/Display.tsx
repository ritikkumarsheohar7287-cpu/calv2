import React from 'react';
import { motion } from 'framer-motion';

interface DisplayProps {
  expression: string;
  result: string;
  error: string;
}

const Display: React.FC<DisplayProps> = ({ expression, result, error }) => {
  return (
    <motion.div
      className="glass-morphism-dark rounded-2xl p-4 md:p-6 space-y-2 md:space-y-3"
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <div className="min-h-[60px] md:min-h-[80px] flex flex-col justify-end">
        <motion.div
          className="text-right text-lg md:text-2xl text-gray-400 font-light overflow-x-auto scrollbar-thin pb-2"
          key={expression}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
        >
          {expression || '0'}
        </motion.div>
        
        {error ? (
          <motion.div
            className="text-right text-2xl md:text-4xl lg:text-5xl font-bold text-red-400 neon-glow"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            {error}
          </motion.div>
        ) : (
          <motion.div
            className="text-right text-3xl md:text-5xl lg:text-6xl font-bold text-blue-400 neon-text overflow-x-auto scrollbar-thin"
            key={result}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            {result || '0'}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Display;
