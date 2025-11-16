import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, Sigma } from 'lucide-react';

interface ModeToggleProps {
  isScientific: boolean;
  onToggle: () => void;
}

const ModeToggle: React.FC<ModeToggleProps> = ({ isScientific, onToggle }) => {
  return (
    <motion.button
      onClick={onToggle}
      className="glass-morphism-dark rounded-2xl p-3 md:p-4 flex items-center gap-2 md:gap-3 hover:bg-white/10 transition-colors"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.div
        animate={{ rotate: isScientific ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {isScientific ? (
          <Sigma className="w-5 h-5 md:w-6 md:h-6 text-purple-400" />
        ) : (
          <Calculator className="w-5 h-5 md:w-6 md:h-6 text-blue-400" />
        )}
      </motion.div>
      <span className="text-sm md:text-base font-semibold text-gray-200">
        {isScientific ? 'Scientific' : 'Standard'}
      </span>
    </motion.button>
  );
};

export default ModeToggle;
