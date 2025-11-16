import React from 'react';
import { motion } from 'framer-motion';
import { ButtonType } from '../types/calculator';

interface ButtonProps {
  label: string;
  value: string;
  type: ButtonType;
  onClick: (value: string) => void;
  span?: number;
  color?: string;
}

const Button: React.FC<ButtonProps> = ({ label, value, type, onClick, span = 1, color }) => {
  const getButtonColor = () => {
    if (color) return color;
    
    switch (type) {
      case 'clear':
        return 'bg-gradient-to-br from-red-500/20 to-red-600/20 hover:from-red-500/30 hover:to-red-600/30 border-red-500/30 text-red-400';
      case 'operator':
        return 'bg-gradient-to-br from-orange-500/20 to-orange-600/20 hover:from-orange-500/30 hover:to-orange-600/30 border-orange-500/30 text-orange-400';
      case 'function':
        return 'bg-gradient-to-br from-purple-500/20 to-purple-600/20 hover:from-purple-500/30 hover:to-purple-600/30 border-purple-500/30 text-purple-400';
      case 'special':
        return 'bg-gradient-to-br from-blue-500/20 to-blue-600/20 hover:from-blue-500/30 hover:to-blue-600/30 border-blue-500/30 text-blue-400';
      default:
        return 'bg-gradient-to-br from-gray-700/40 to-gray-800/40 hover:from-gray-700/60 hover:to-gray-800/60 border-gray-600/30 text-gray-200';
    }
  };

  return (
    <motion.button
      className={`
        ${getButtonColor()}
        backdrop-blur-sm
        border
        rounded-xl md:rounded-2xl
        p-3 md:p-4 lg:p-5
        font-semibold
        text-sm md:text-base lg:text-lg
        transition-all
        duration-200
        ${span === 2 ? 'col-span-2' : ''}
        relative
        overflow-hidden
        group
      `}
      onClick={() => onClick(value)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6 }}
      />
      <span className="relative z-10">{label}</span>
      <motion.div
        className="absolute inset-0 rounded-xl md:rounded-2xl"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        style={{
          boxShadow: type === 'operator' 
            ? '0 0 20px rgba(251, 146, 60, 0.3)' 
            : type === 'function'
            ? '0 0 20px rgba(168, 85, 247, 0.3)'
            : type === 'special'
            ? '0 0 20px rgba(59, 130, 246, 0.3)'
            : '0 0 20px rgba(107, 114, 128, 0.3)'
        }}
      />
    </motion.button>
  );
};

export default Button;
