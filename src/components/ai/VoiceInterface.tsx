import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MicrophoneIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  VolumeUpIcon,
  VolumeOffIcon,
  AdjustmentsHorizontalIcon,
  Cog6ToothIcon,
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

interface VoiceInterfaceProps {
  onTranscript?: (text: string) => void;
  onCommand?: (command: string) => void;
  className?: string;
}

interface VoiceState {
  isListening: boolean;
  isProcessing: boolean;
  isSpeaking: boolean;
  transcript: string;
  confidence: number;
  isSupported: boolean;
  error: string | null;
}

const VoiceInterface: React.FC<VoiceInterfaceProps> = ({ 
  onTranscript, 
  onCommand, 
  className = '' 
}) => {
  const [voiceState, setVoiceState] = useState<VoiceState>({
    isListening: false,
    isProcessing: false,
    isSpeaking: false,
    transcript: '',
    confidence: 0,
    isSupported: false,
    error: null
  });

  const [isOpen, setIsOpen] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [language, setLanguage] = useState('en-US');
  
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Check for browser support
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const SpeechSynthesis = window.speechSynthesis;
    
    if (SpeechRecognition && SpeechSynthesis) {
      setVoiceState(prev => ({ ...prev, isSupported: true }));
      
      // Initialize speech recognition
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = language;

      recognitionRef.current.onstart = () => {
        setVoiceState(prev => ({ ...prev, isListening: true, error: null }));
      };

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        setVoiceState(prev => ({
          ...prev,
          transcript: finalTranscript || interimTranscript,
          confidence: event.results[event.resultIndex]?.[0]?.confidence || 0
        }));

        if (finalTranscript) {
          onTranscript?.(finalTranscript);
          processCommand(finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event) => {
        setVoiceState(prev => ({
          ...prev,
          isListening: false,
          error: `Recognition error: ${event.error}`
        }));
      };

      recognitionRef.current.onend = () => {
        setVoiceState(prev => ({ ...prev, isListening: false }));
      };
    } else {
      setVoiceState(prev => ({ 
        ...prev, 
        isSupported: false, 
        error: 'Speech recognition not supported in this browser' 
      }));
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [language, onTranscript]);

  const processCommand = (text: string) => {
    const command = text.toLowerCase();
    
    // Job search commands
    if (command.includes('find job') || command.includes('search job')) {
      onCommand?.('job_search');
      speak('I\'ll help you find jobs. What type of position are you looking for?');
    }
    
    // Resume commands
    else if (command.includes('resume') || command.includes('cv')) {
      onCommand?.('resume_optimization');
      speak('I can help optimize your resume. Would you like to upload it for analysis?');
    }
    
    // Interview commands
    else if (command.includes('interview') || command.includes('prepare')) {
      onCommand?.('interview_prep');
      speak('Let\'s prepare for your interview. What company and position are you interviewing for?');
    }
    
    // Salary commands
    else if (command.includes('salary') || command.includes('negotiate')) {
      onCommand?.('salary_negotiation');
      speak('I\'ll help you negotiate the best salary. What\'s your target role and experience level?');
    }
    
    // General help
    else if (command.includes('help') || command.includes('what can you do')) {
      speak('I can help you find jobs, optimize your resume, prepare for interviews, and negotiate salaries. What would you like to do?');
    }
    
    // Default response
    else {
      speak('I understand you\'re looking for help with your job search. I can assist with finding jobs, resume optimization, interview preparation, and salary negotiation. What specific area would you like help with?');
    }
  };

  const speak = (text: string) => {
    if (!window.speechSynthesis || isMuted) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.volume = volume;
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onstart = () => {
      setVoiceState(prev => ({ ...prev, isSpeaking: true }));
    };

    utterance.onend = () => {
      setVoiceState(prev => ({ ...prev, isSpeaking: false }));
    };

    utterance.onerror = (event) => {
      setVoiceState(prev => ({ 
        ...prev, 
        isSpeaking: false, 
        error: `Speech error: ${event.error}` 
      }));
    };

    synthesisRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    if (!recognitionRef.current || voiceState.isListening) return;
    
    try {
      recognitionRef.current.start();
    } catch (error) {
      setVoiceState(prev => ({ 
        ...prev, 
        error: 'Failed to start voice recognition' 
      }));
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && voiceState.isListening) {
      recognitionRef.current.stop();
    }
  };

  const toggleListening = () => {
    if (voiceState.isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  };

  if (!voiceState.isSupported) {
    return (
      <div className={`glass-card p-4 rounded-xl border border-red-500/20 ${className}`}>
        <div className="flex items-center space-x-3">
          <XMarkIcon className="w-5 h-5 text-red-400" />
          <span className="text-sm text-red-300">
            Voice interface not supported in this browser
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Voice Interface Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`glass-card p-4 rounded-xl border transition-all duration-300 flex items-center space-x-3 ${
          voiceState.isListening 
            ? 'border-green-500/50 bg-green-500/10' 
            : voiceState.isSpeaking
            ? 'border-blue-500/50 bg-blue-500/10'
            : 'border-white/20 hover:bg-white/10'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={{
            scale: voiceState.isListening ? [1, 1.2, 1] : 1,
            rotate: voiceState.isProcessing ? 360 : 0
          }}
          transition={{
            duration: voiceState.isListening ? 1 : 0,
            repeat: voiceState.isListening ? Infinity : 0,
            ease: "linear"
          }}
        >
          <MicrophoneIcon className={`w-5 h-5 ${
            voiceState.isListening ? 'text-green-400' : 
            voiceState.isSpeaking ? 'text-blue-400' : 
            'text-white'
          }`} />
        </motion.div>
        
        <div className="flex flex-col">
          <span className="text-sm font-medium text-white">
            {voiceState.isListening ? 'Listening...' : 
             voiceState.isSpeaking ? 'Speaking...' : 
             'Voice Interface'}
          </span>
          {voiceState.transcript && (
            <span className="text-xs text-gray-300 truncate max-w-32">
              {voiceState.transcript}
            </span>
          )}
        </div>

        {voiceState.isListening && (
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="w-2 h-2 bg-green-400 rounded-full"
          />
        )}
      </motion.button>

      {/* Voice Control Panel */}
      <AnimatePresence>
        {isOpen && (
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
                <h3 className="text-lg font-semibold text-white">Voice Interface</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <CloseIcon className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              {/* Status */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Status</span>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${
                      voiceState.isListening ? 'bg-green-400' : 
                      voiceState.isSpeaking ? 'bg-blue-400' : 
                      'bg-gray-400'
                    }`} />
                    <span className="text-sm text-white">
                      {voiceState.isListening ? 'Listening' : 
                       voiceState.isSpeaking ? 'Speaking' : 
                       'Ready'}
                    </span>
                  </div>
                </div>

                {voiceState.confidence > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">Confidence</span>
                    <span className="text-sm text-white">
                      {(voiceState.confidence * 100).toFixed(1)}%
                    </span>
                  </div>
                )}

                {voiceState.error && (
                  <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
                    <p className="text-sm text-red-300">{voiceState.error}</p>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <motion.button
                    onClick={toggleListening}
                    disabled={voiceState.isSpeaking}
                    className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                      voiceState.isListening
                        ? 'bg-red-500 text-white hover:bg-red-600'
                        : 'bg-green-500 text-white hover:bg-green-600'
                    } ${voiceState.isSpeaking ? 'opacity-50 cursor-not-allowed' : ''}`}
                    whileHover={{ scale: voiceState.isSpeaking ? 1 : 1.02 }}
                    whileTap={{ scale: voiceState.isSpeaking ? 1 : 0.98 }}
                  >
                    {voiceState.isListening ? (
                      <>
                        <StopIcon className="w-4 h-4" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <MicrophoneIcon className="w-4 h-4" />
                        <span>Start</span>
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    onClick={stopSpeaking}
                    disabled={!voiceState.isSpeaking}
                    className="p-2 bg-blue-500/20 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    whileHover={{ scale: voiceState.isSpeaking ? 1.05 : 1 }}
                    whileTap={{ scale: voiceState.isSpeaking ? 0.95 : 1 }}
                  >
                    <SpeakerXMarkIcon className="w-4 h-4" />
                  </motion.button>
                </div>

                {/* Volume Control */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">Volume</span>
                    <span className="text-sm text-white">{Math.round(volume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Mute Toggle */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Mute</span>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className={`p-2 rounded-lg transition-colors ${
                      isMuted 
                        ? 'bg-red-500/20 text-red-300' 
                        : 'bg-green-500/20 text-green-300'
                    }`}
                  >
                    {isMuted ? (
                      <VolumeOffIcon className="w-4 h-4" />
                    ) : (
                      <VolumeUpIcon className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Quick Commands */}
              <div className="pt-3 border-t border-white/10">
                <h4 className="text-sm font-medium text-gray-300 mb-2">Quick Commands</h4>
                <div className="grid grid-cols-2 gap-2">
                  <motion.button
                    onClick={() => speak('Find jobs')}
                    className="flex items-center space-x-2 px-3 py-2 bg-blue-500/20 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-colors text-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <BriefcaseIcon className="w-4 h-4" />
                    <span>Find Jobs</span>
                  </motion.button>
                  <motion.button
                    onClick={() => speak('Optimize resume')}
                    className="flex items-center space-x-2 px-3 py-2 bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 transition-colors text-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <DocumentTextIcon className="w-4 h-4" />
                    <span>Resume</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VoiceInterface;


