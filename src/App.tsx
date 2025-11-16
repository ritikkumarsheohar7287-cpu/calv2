import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import StatusBar from './components/StatusBar';
import Display from './components/Display';
import ButtonGrid from './components/ButtonGrid';
import History from './components/History';
import VoiceControl from './components/VoiceControl';
import ModeToggle from './components/ModeToggle';
import { HistoryItem, MemoryState } from './types/calculator';
import { CalculatorEngine } from './utils/calculator';
import { soundEffects } from './utils/soundEffects';
import { useVoiceRecognition } from './hooks/useVoiceRecognition';

function App() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('0');
  const [error, setError] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isScientific, setIsScientific] = useState(true);
  const [isActive, setIsActive] = useState(false);
  const [memory, setMemory] = useState<MemoryState>({ value: 0, hasValue: false });
  const [lastInteraction, setLastInteraction] = useState(Date.now());

  useEffect(() => {
    const savedHistory = localStorage.getItem('calculatorHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('calculatorHistory', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    const checkActivity = setInterval(() => {
      const timeSinceLastInteraction = Date.now() - lastInteraction;
      setIsActive(timeSinceLastInteraction < 5000);
    }, 1000);

    return () => clearInterval(checkActivity);
  }, [lastInteraction]);

  const handleVoiceTranscript = (text: string) => {
    soundEffects.playSuccess();
    setExpression(prev => prev + text);
    setLastInteraction(Date.now());
  };

  const { isListening, isSupported, startListening, stopListening } = useVoiceRecognition(handleVoiceTranscript);

  const handleButtonClick = (value: string) => {
    soundEffects.playClick();
    setLastInteraction(Date.now());
    setError('');

    if (value === '=') {
      handleCalculate();
    } else if (value === 'AC') {
      setExpression('');
      setResult('0');
      setError('');
    } else if (value === 'C') {
      setExpression(expression.slice(0, -1));
    } else if (value === 'MC') {
      setMemory({ value: 0, hasValue: false });
    } else if (value === 'MR') {
      if (memory.hasValue) {
        setExpression(expression + memory.value.toString());
      }
    } else if (value === 'M+') {
      try {
        const currentResult = parseFloat(result);
        setMemory({ value: memory.value + currentResult, hasValue: true });
      } catch (e) {
        // Ignore
      }
    } else if (value === 'M-') {
      try {
        const currentResult = parseFloat(result);
        setMemory({ value: memory.value - currentResult, hasValue: true });
      } catch (e) {
        // Ignore
      }
    } else {
      setExpression(expression + value);
    }
  };

  const handleCalculate = () => {
    if (!expression) return;

    try {
      const calculatedResult = CalculatorEngine.evaluate(expression);
      setResult(calculatedResult);
      
      const newHistoryItem: HistoryItem = {
        id: Date.now().toString(),
        expression,
        result: calculatedResult,
        timestamp: Date.now(),
      };
      
      setHistory([newHistoryItem, ...history.slice(0, 49)]);
      soundEffects.playSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error');
      soundEffects.playError();
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    soundEffects.playClick();
  };

  const handleSelectHistory = (item: HistoryItem) => {
    setExpression(item.expression);
    setResult(item.result);
    soundEffects.playClick();
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-3 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        <StatusBar isActive={isActive} />

        <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="glass-morphism rounded-3xl p-4 md:p-6 lg:p-8 space-y-4 md:space-y-6"
            >
              <div className="flex items-center justify-between gap-2 md:gap-4">
                <ModeToggle 
                  isScientific={isScientific} 
                  onToggle={() => setIsScientific(!isScientific)} 
                />
                <VoiceControl
                  isListening={isListening}
                  isSupported={isSupported}
                  onToggle={handleVoiceToggle}
                />
              </div>

              <Display expression={expression} result={result} error={error} />
              
              <ButtonGrid 
                onButtonClick={handleButtonClick}
                isScientific={isScientific}
              />
            </motion.div>
          </div>

          <div className="lg:col-span-1">
            <div className="h-full min-h-[400px] lg:min-h-[600px]">
              <History
                history={history}
                onClearHistory={handleClearHistory}
                onSelectHistory={handleSelectHistory}
              />
            </div>
          </div>
        </div>

        <motion.div
          className="text-center text-gray-500 text-xs md:text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p>4K Scientific Calculator • Advanced Mathematical Functions • Voice Commands Enabled</p>
          <p className="mt-1">© 2025 Built with React, TypeScript & Tailwind CSS</p>
        </motion.div>
      </div>
    </div>
  );
}

export default App;
