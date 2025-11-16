import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { motion } from 'framer-motion';

interface StatusBarProps {
  isActive: boolean;
}

const StatusBar: React.FC<StatusBarProps> = ({ isActive }) => {
  const [time, setTime] = useState(new Date());
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getSignalStrength = () => {
    return isOnline ? Math.floor(Math.random() * 2) + 3 : 0;
  };

  const signalStrength = getSignalStrength();

  return (
    <motion.div 
      className="glass-morphism-dark rounded-2xl p-3 md:p-4 flex items-center justify-between gap-2 md:gap-4"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-2 md:gap-3">
        <motion.div
          animate={{ scale: isOnline ? [1, 1.1, 1] : 1 }}
          transition={{ repeat: isOnline ? Infinity : 0, duration: 2 }}
          className="relative"
        >
          {isOnline ? (
            <Wifi className="w-4 h-4 md:w-5 md:h-5 text-emerald-400" />
          ) : (
            <WifiOff className="w-4 h-4 md:w-5 md:h-5 text-red-400" />
          )}
          {isOnline && (
            <div className="absolute -top-1 -right-1 flex gap-0.5">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`w-0.5 h-2 rounded-full ${
                    i < signalStrength ? 'bg-emerald-400' : 'bg-gray-600'
                  }`}
                  style={{ height: `${(i + 1) * 3}px` }}
                />
              ))}
            </div>
          )}
        </motion.div>
        <span className="text-xs md:text-sm text-gray-300 font-medium">
          {isOnline ? 'Online' : 'Offline'}
        </span>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="text-right">
          <div className="text-base md:text-lg font-bold text-blue-400 neon-text">
            {formatTime(time)}
          </div>
          <div className="text-xs text-gray-400 hidden sm:block">
            {formatDate(time)}
          </div>
        </div>

        <motion.div
          className="flex items-center gap-2 px-2 md:px-3 py-1 md:py-1.5 rounded-lg"
          animate={{
            backgroundColor: isActive 
              ? 'rgba(16, 185, 129, 0.2)' 
              : 'rgba(107, 114, 128, 0.2)'
          }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="w-2 h-2 rounded-full"
            animate={{
              backgroundColor: isActive ? '#10b981' : '#6b7280',
              boxShadow: isActive 
                ? '0 0 10px rgba(16, 185, 129, 0.8)' 
                : 'none'
            }}
          />
          <span className="text-xs font-semibold text-gray-300">
            {isActive ? 'Active' : 'Idle'}
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default StatusBar;
