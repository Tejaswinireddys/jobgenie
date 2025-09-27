import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChatBubbleLeftRightIcon,
  MicrophoneIcon,
  XMarkIcon,
  PaperAirplaneIcon,
  SparklesIcon,
  UserIcon,
  CpuChipIcon,
  LightBulbIcon,
  RocketLaunchIcon,
  ChartBarIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  HeartIcon,
  FireIcon,
  TrophyIcon,
  StarIcon,
  CheckIcon,
  BoltIcon,
  ArrowTrendingUpIcon,
  UserPlusIcon,
  GlobeAltIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  CurrencyDollarIcon,
  CalendarDaysIcon,
  WrenchScrewdriverIcon,
  PuzzlePieceIcon,
  BeakerIcon,
  EyeIcon,
  CommandLineIcon,
  ShieldCheckIcon,
  BellIcon,
  Cog6ToothIcon,
  MagnifyingGlassIcon,
  HomeIcon,
  UserGroupIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  VolumeUpIcon,
  VolumeOffIcon,
  AdjustmentsHorizontalIcon,
  CogIcon,
  InformationCircleIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  QuestionMarkCircleIcon,
  ChatBubbleLeftIcon,
  ChatBubbleLeftRightIcon as ChatIcon,
  MicrophoneIcon as MicIcon,
  PaperAirplaneIcon as SendIcon,
  SparklesIcon as SparkleIcon,
  UserIcon as UserIconAlt,
  CpuChipIcon as ChipIcon,
  LightBulbIcon as BulbIcon,
  RocketLaunchIcon as RocketIcon,
  ChartBarIcon as AnalyticsIcon,
  BriefcaseIcon as JobIcon,
  DocumentTextIcon as DocumentIcon,
  HeartIcon as HeartIconAlt,
  FireIcon as FireIconAlt,
  TrophyIcon as TrophyIconAlt,
  StarIcon as StarIconAlt,
  CheckIcon as CheckIconAlt,
  BoltIcon as BoltIconAlt,
  ArrowTrendingUpIcon as TrendIcon,
  UserPlusIcon as UserPlusIconAlt,
  GlobeAltIcon as GlobeIcon,
  BuildingOfficeIcon as BuildingIcon,
  AcademicCapIcon as CapIcon,
  CurrencyDollarIcon as MoneyIcon,
  CalendarDaysIcon as CalendarIcon,
  WrenchScrewdriverIcon as WrenchIcon,
  PuzzlePieceIcon as PuzzleIcon,
  BeakerIcon as BeakerIconAlt,
  EyeIcon as EyeIconAlt,
  CommandLineIcon as TerminalIcon,
  ShieldCheckIcon as ShieldIcon,
  BellIcon as NotificationIcon,
  Cog6ToothIcon as SettingsIcon,
  MagnifyingGlassIcon as SearchIcon,
  HomeIcon as HomeIconAlt,
  UserGroupIcon as TeamIcon,
  PlayIcon as PlayIconAlt,
  PauseIcon as PauseIconAlt,
  StopIcon as StopIconAlt,
  SpeakerWaveIcon as SpeakerIcon,
  SpeakerXMarkIcon as SpeakerOffIcon,
  VolumeUpIcon as VolumeIcon,
  VolumeOffIcon as VolumeOffIconAlt,
  AdjustmentsHorizontalIcon as AdjustIcon,
  CogIcon as CogIconAlt,
  InformationCircleIcon as InfoIcon,
  ExclamationTriangleIcon as WarningIcon,
  CheckCircleIcon as SuccessIcon,
  XCircleIcon as ErrorIcon,
  QuestionMarkCircleIcon as QuestionIcon,
  ChatBubbleLeftIcon as ChatLeftIcon
} from '@heroicons/react/24/outline';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'text' | 'voice' | 'action';
  action?: {
    type: 'job_search' | 'resume_optimization' | 'interview_prep' | 'salary_negotiation';
    data?: any;
  };
}

interface ModernChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

const ModernChatbot: React.FC<ModernChatbotProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your AI job search assistant. I can help you find jobs, optimize your resume, prepare for interviews, and much more. What would you like to do today?",
      sender: 'ai',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(text);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('job') || input.includes('search') || input.includes('find')) {
      return "I can help you find the perfect job! I'll search through thousands of opportunities and match them to your skills and preferences. What type of role are you looking for?";
    } else if (input.includes('resume') || input.includes('cv')) {
      return "Let me help you optimize your resume! I can analyze your current resume, suggest improvements, and ensure it's ATS-friendly. Would you like to upload your resume for analysis?";
    } else if (input.includes('interview') || input.includes('prepare')) {
      return "Great! I can help you prepare for interviews with practice questions, tips, and personalized advice based on the company and role. What position are you interviewing for?";
    } else if (input.includes('salary') || input.includes('negotiate')) {
      return "I can help you negotiate the best salary! I'll analyze market data, your experience, and the role to give you specific negotiation strategies. What's your target role?";
    } else if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      return "Hello! I'm here to help you with your job search journey. Whether you need help finding jobs, optimizing your resume, or preparing for interviews, I've got you covered!";
    } else {
      return "I understand you're looking for help with your job search. I can assist you with finding jobs, resume optimization, interview preparation, salary negotiation, and more. What specific area would you like help with?";
    }
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      setIsListening(false);
      // Stop voice recognition
    } else {
      setIsListening(true);
      // Start voice recognition
      // In a real implementation, you would integrate with Web Speech API
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputText);
    }
  };

  const quickActions = [
    { label: 'Find Jobs', icon: BriefcaseIcon, action: 'job_search' },
    { label: 'Optimize Resume', icon: DocumentTextIcon, action: 'resume_optimization' },
    { label: 'Interview Prep', icon: AcademicCapIcon, action: 'interview_prep' },
    { label: 'Salary Negotiation', icon: CurrencyDollarIcon, action: 'salary_negotiation' }
  ];

  const handleQuickAction = (action: string) => {
    const actionMessages = {
      job_search: "Let me help you find the perfect job! What type of role are you looking for?",
      resume_optimization: "I'll help you optimize your resume! Please upload your current resume for analysis.",
      interview_prep: "Great! Let's prepare you for your interview. What company and position are you interviewing for?",
      salary_negotiation: "I'll help you negotiate the best salary! What's your target role and current experience level?"
    };

    const aiMessage: Message = {
      id: Date.now().toString(),
      text: actionMessages[action as keyof typeof actionMessages],
      sender: 'ai',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, aiMessage]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-end p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Chat Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", bounce: 0.3 }}
            className="relative w-full max-w-md h-[600px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <CpuChipIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">AI Assistant</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Always here to help</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <motion.button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {isMuted ? (
                    <SpeakerXMarkIcon className="w-5 h-5 text-gray-500" />
                  ) : (
                    <SpeakerWaveIcon className="w-5 h-5 text-gray-500" />
                  )}
                </motion.button>
                <motion.button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <XMarkIcon className="w-5 h-5 text-gray-500" />
                </motion.button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-3 max-w-[80%] ${
                    message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.sender === 'user' 
                        ? 'bg-blue-500' 
                        : 'bg-gradient-to-r from-purple-500 to-pink-500'
                    }`}>
                      {message.sender === 'user' ? (
                        <UserIcon className="w-4 h-4 text-white" />
                      ) : (
                        <SparklesIcon className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className={`px-4 py-3 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                    }`}>
                      <p className="text-sm">{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                      <SparklesIcon className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-gray-100 dark:bg-gray-800 px-4 py-3 rounded-2xl">
                      <div className="flex space-x-1">
                        <motion.div
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="w-2 h-2 bg-gray-400 rounded-full"
                        />
                        <motion.div
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                          className="w-2 h-2 bg-gray-400 rounded-full"
                        />
                        <motion.div
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
                          className="w-2 h-2 bg-gray-400 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-2 gap-2 mb-4">
                {quickActions.map((action, index) => (
                  <motion.button
                    key={action.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleQuickAction(action.action)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <action.icon className="w-4 h-4 text-blue-500" />
                    <span className="text-gray-700 dark:text-gray-300">{action.label}</span>
                  </motion.button>
                ))}
              </div>

              {/* Input Area */}
              <div className="flex items-center space-x-2">
                <motion.button
                  onClick={handleVoiceToggle}
                  className={`p-2 rounded-lg transition-colors ${
                    isListening 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MicrophoneIcon className="w-5 h-5" />
                </motion.button>

                <div className="flex-1 relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <motion.button
                    onClick={() => handleSendMessage(inputText)}
                    disabled={!inputText.trim()}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <PaperAirplaneIcon className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ModernChatbot;


