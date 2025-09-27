import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CpuChipIcon,
  MicrophoneIcon,
  SparklesIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  WifiIcon,
  SignalIcon,
  BatteryIcon,
  Cog6ToothIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  VolumeUpIcon,
  VolumeOffIcon,
  AdjustmentsHorizontalIcon,
  InformationCircleIcon,
  LightBulbIcon,
  RocketLaunchIcon,
  ChartBarIcon,
  DocumentTextIcon,
  BriefcaseIcon,
  UserIcon,
  GlobeAltIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  CurrencyDollarIcon,
  CalendarDaysIcon,
  BellIcon,
  HeartIcon,
  StarIcon,
  FireIcon,
  TrophyIcon,
  BoltIcon,
  ArrowTrendingUpIcon,
  UserPlusIcon,
  MagnifyingGlassIcon,
  CommandLineIcon,
  ShieldCheckIcon,
  WrenchScrewdriverIcon,
  PuzzlePieceIcon,
  BeakerIcon,
  EyeIcon,
  ChatBubbleLeftRightIcon,
  XMarkIcon,
  Bars3Icon,
  SunIcon,
  MoonIcon,
  ArrowRightIcon,
  CheckIcon,
  XMarkIcon as CloseIcon
} from '@heroicons/react/24/outline';

interface AIStatusIndicatorProps {
  className?: string;
}

interface AIStatus {
  isConnected: boolean;
  isListening: boolean;
  isProcessing: boolean;
  isReady: boolean;
  lastActivity: Date;
  services: {
    voiceRecognition: boolean;
    naturalLanguageProcessing: boolean;
    jobMatching: boolean;
    resumeOptimization: boolean;
    interviewPrep: boolean;
    salaryNegotiation: boolean;
  };
  performance: {
    responseTime: number;
    accuracy: number;
    uptime: number;
  };
}

const AIStatusIndicator: React.FC<AIStatusIndicatorProps> = ({ className = '' }) => {
  const [status, setStatus] = useState<AIStatus>({
    isConnected: false,
    isListening: false,
    isProcessing: false,
    isReady: false,
    lastActivity: new Date(),
    services: {
      voiceRecognition: false,
      naturalLanguageProcessing: false,
      jobMatching: false,
      resumeOptimization: false,
      interviewPrep: false,
      salaryNegotiation: false,
    },
    performance: {
      responseTime: 0,
      accuracy: 0,
      uptime: 0,
    }
  });

  const [showDetails, setShowDetails] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  // Simulate AI initialization and status checking
  useEffect(() => {
    const initializeAI = async () => {
      setIsInitializing(true);
      
      // Simulate AI service initialization
      const services = [
        'voiceRecognition',
        'naturalLanguageProcessing', 
        'jobMatching',
        'resumeOptimization',
        'interviewPrep',
        'salaryNegotiation'
      ];

      for (let i = 0; i < services.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 500));
        
        setStatus(prev => ({
          ...prev,
          services: {
            ...prev.services,
            [services[i]]: true
          }
        }));
      }

      // Final status update
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setStatus(prev => ({
        ...prev,
        isConnected: true,
        isReady: true,
        performance: {
          responseTime: Math.random() * 200 + 100, // 100-300ms
          accuracy: 95 + Math.random() * 4, // 95-99%
          uptime: 99.9
        }
      }));

      setIsInitializing(false);
    };

    initializeAI();
  }, []);

  // Simulate periodic status updates
  useEffect(() => {
    if (!status.isReady) return;

    const interval = setInterval(() => {
      setStatus(prev => ({
        ...prev,
        lastActivity: new Date(),
        performance: {
          ...prev.performance,
          responseTime: Math.random() * 200 + 100,
          accuracy: 95 + Math.random() * 4,
        }
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, [status.isReady]);

  const getStatusColor = () => {
    if (isInitializing) return 'text-yellow-400';
    if (!status.isConnected) return 'text-red-400';
    if (status.isProcessing) return 'text-blue-400';
    if (status.isListening) return 'text-green-400';
    return 'text-green-400';
  };

  const getStatusText = () => {
    if (isInitializing) return 'Initializing...';
    if (!status.isConnected) return 'AI Offline';
    if (status.isProcessing) return 'Processing...';
    if (status.isListening) return 'Listening...';
    return 'AI Ready';
  };

  const getStatusIcon = () => {
    if (isInitializing) return Cog6ToothIcon;
    if (!status.isConnected) return XCircleIcon;
    if (status.isProcessing) return CpuChipIcon;
    if (status.isListening) return MicrophoneIcon;
    return CheckCircleIcon;
  };

  const StatusIcon = getStatusIcon();

  return (
    <div className={`relative ${className}`}>
      {/* Main Status Indicator */}
      <motion.button
        onClick={() => setShowDetails(!showDetails)}
        className="glass-card p-3 rounded-xl border border-white/20 hover:bg-white/10 transition-all duration-300 flex items-center space-x-3"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={{ 
            scale: status.isReady ? [1, 1.2, 1] : 1,
            rotate: status.isProcessing ? 360 : 0
          }}
          transition={{ 
            duration: status.isReady ? 2 : 0,
            repeat: status.isReady ? Infinity : 0,
            ease: "linear"
          }}
          className={`w-3 h-3 rounded-full ${getStatusColor().replace('text-', 'bg-')}`}
        />
        
        <StatusIcon className={`w-4 h-4 ${getStatusColor()}`} />
        
        <span className="text-sm font-medium text-white">
          {getStatusText()}
        </span>

        {status.isReady && (
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-2 h-2 bg-green-400 rounded-full"
          />
        )}
      </motion.button>

      {/* Detailed Status Panel */}
      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-80 glass-card rounded-2xl border border-white/20 p-6 z-50"
          >
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">AI Status</h3>
                <button
                  onClick={() => setShowDetails(false)}
                  className="p-1 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <CloseIcon className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              {/* Connection Status */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Connection</span>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${status.isConnected ? 'bg-green-400' : 'bg-red-400'}`} />
                    <span className="text-sm text-white">
                      {status.isConnected ? 'Connected' : 'Disconnected'}
                    </span>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">Response Time</span>
                    <span className="text-sm text-white">{status.performance.responseTime.toFixed(0)}ms</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">Accuracy</span>
                    <span className="text-sm text-white">{status.performance.accuracy.toFixed(1)}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">Uptime</span>
                    <span className="text-sm text-white">{status.performance.uptime}%</span>
                  </div>
                </div>

                {/* Services Status */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-300">Services</h4>
                  {Object.entries(status.services).map(([service, isActive]) => (
                    <div key={service} className="flex items-center justify-between">
                      <span className="text-sm text-gray-300 capitalize">
                        {service.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-400' : 'bg-red-400'}`} />
                        <span className="text-sm text-white">
                          {isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="pt-3 border-t border-white/10">
                  <div className="grid grid-cols-2 gap-2">
                    <motion.button
                      className="flex items-center space-x-2 px-3 py-2 bg-blue-500/20 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-colors text-sm"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <MicrophoneIcon className="w-4 h-4" />
                      <span>Voice Test</span>
                    </motion.button>
                    <motion.button
                      className="flex items-center space-x-2 px-3 py-2 bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 transition-colors text-sm"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Cog6ToothIcon className="w-4 h-4" />
                      <span>Settings</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIStatusIndicator;


