import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { CalculatorButton } from '../types/calculator';

interface ButtonGridProps {
  onButtonClick: (value: string) => void;
  isScientific: boolean;
}

const ButtonGrid: React.FC<ButtonGridProps> = ({ onButtonClick, isScientific }) => {
  const scientificButtons: CalculatorButton[] = [
    { label: 'sin', value: 'sin(', type: 'function' },
    { label: 'cos', value: 'cos(', type: 'function' },
    { label: 'tan', value: 'tan(', type: 'function' },
    { label: 'asin', value: 'asin(', type: 'function' },
    { label: 'acos', value: 'acos(', type: 'function' },
    { label: 'atan', value: 'atan(', type: 'function' },
    { label: 'log', value: 'log(', type: 'function' },
    { label: 'ln', value: 'ln(', type: 'function' },
    { label: 'x!', value: '!', type: 'function' },
    { label: '√', value: 'sqrt(', type: 'function' },
    { label: 'x²', value: '^2', type: 'function' },
    { label: 'xʸ', value: '^', type: 'function' },
    { label: 'π', value: 'π', type: 'special' },
    { label: 'e', value: 'e', type: 'special' },
    { label: '(', value: '(', type: 'special' },
    { label: ')', value: ')', type: 'special' },
  ];

  const basicButtons: CalculatorButton[] = [
    { label: 'AC', value: 'AC', type: 'clear' },
    { label: 'C', value: 'C', type: 'clear' },
    { label: '%', value: '%', type: 'operator' },
    { label: '÷', value: '÷', type: 'operator' },
    { label: '7', value: '7', type: 'number' },
    { label: '8', value: '8', type: 'number' },
    { label: '9', value: '9', type: 'number' },
    { label: '×', value: '×', type: 'operator' },
    { label: '4', value: '4', type: 'number' },
    { label: '5', value: '5', type: 'number' },
    { label: '6', value: '6', type: 'number' },
    { label: '-', value: '-', type: 'operator' },
    { label: '1', value: '1', type: 'number' },
    { label: '2', value: '2', type: 'number' },
    { label: '3', value: '3', type: 'number' },
    { label: '+', value: '+', type: 'operator' },
    { label: '0', value: '0', type: 'number', span: 2 },
    { label: '.', value: '.', type: 'number' },
    { label: '=', value: '=', type: 'special', color: 'bg-gradient-to-br from-emerald-500/30 to-emerald-600/30 hover:from-emerald-500/40 hover:to-emerald-600/40 border-emerald-500/40 text-emerald-400' },
  ];

  return (
    <div className="space-y-3 md:space-y-4">
      {isScientific && (
        <motion.div
          className="grid grid-cols-4 gap-2 md:gap-3"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          {scientificButtons.map((btn, index) => (
            <Button
              key={index}
              label={btn.label}
              value={btn.value}
              type={btn.type}
              onClick={onButtonClick}
              span={btn.span}
              color={btn.color}
            />
          ))}
        </motion.div>
      )}
      
      <div className="grid grid-cols-4 gap-2 md:gap-3">
        {basicButtons.map((btn, index) => (
          <Button
            key={index}
            label={btn.label}
            value={btn.value}
            type={btn.type}
            onClick={onButtonClick}
            span={btn.span}
            color={btn.color}
          />
        ))}
      </div>
    </div>
  );
};

export default ButtonGrid;
