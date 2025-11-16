import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History as HistoryIcon, Trash2, Copy } from 'lucide-react';
import { HistoryItem } from '../types/calculator';

interface HistoryProps {
  history: HistoryItem[];
  onClearHistory: () => void;
  onSelectHistory: (item: HistoryItem) => void;
}

const History: React.FC<HistoryProps> = ({ history, onClearHistory, onSelectHistory }) => {
  const copyToClipboard = (text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
  };

  return (
    <motion.div
      className="glass-morphism-dark rounded-2xl p-4 md:p-6 h-full flex flex-col"
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <HistoryIcon className="w-5 h-5 md:w-6 md:h-6 text-blue-400" />
          <h2 className="text-lg md:text-xl font-bold text-gray-200">History</h2>
        </div>
        {history.length > 0 && (
          <motion.button
            onClick={onClearHistory}
            className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
          </motion.button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin space-y-2 md:space-y-3">
        <AnimatePresence mode="popLayout">
          {history.length === 0 ? (
            <motion.div
              className="text-center text-gray-500 py-8 md:py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-sm md:text-base">No calculations yet</p>
            </motion.div>
          ) : (
            history.map((item, index) => (
              <motion.div
                key={item.id}
                className="glass-morphism p-3 md:p-4 rounded-xl cursor-pointer hover:bg-white/10 transition-colors group"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onSelectHistory(item)}
                layout
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="text-xs md:text-sm text-gray-400 truncate">
                      {item.expression}
                    </div>
                    <div className="text-base md:text-lg font-bold text-blue-400 truncate mt-1">
                      = {item.result}
                    </div>
                  </div>
                  <motion.button
                    onClick={(e) => copyToClipboard(item.result, e)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/30"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Copy className="w-3 h-3 md:w-4 md:h-4 text-blue-400" />
                  </motion.button>
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  {new Date(item.timestamp).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default History;
