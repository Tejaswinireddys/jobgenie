import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';
import {
  MagnifyingGlassIcon,
  SparklesIcon,
  RocketLaunchIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  AcademicCapIcon,
  CurrencyDollarIcon,
  UserIcon,
  Cog6ToothIcon,
  XMarkIcon,
  ArrowRightIcon,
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
  TrophyIcon,
  BoltIcon,
  ArrowTrendingUpIcon,
  UserPlusIcon,
  GlobeAltIcon,
  BuildingOfficeIcon,
  CalendarDaysIcon,
  WrenchScrewdriverIcon,
  PuzzlePieceIcon,
  BeakerIcon,
  CommandLineIcon,
  ShieldCheckIcon,
  BellIcon,
  EyeIcon,
  HeartIcon,
  StarIcon,
  FireIcon,
  SunIcon,
  MoonIcon,
  Bars3Icon,
  CheckIcon,
  XMarkIcon as CloseIcon
} from '@heroicons/react/24/outline';

interface FloatingActionButtonsProps {
  className?: string;
}

const FloatingActionButtons: React.FC<FloatingActionButtonsProps> = ({ className = '' }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const router = useRouter();

  const actions = [
    {
      id: 'search',
      icon: MagnifyingGlassIcon,
      label: 'Find Jobs',
      gradient: 'from-blue-500 to-purple-500',
      hoverGradient: 'from-blue-600 to-purple-600',
      action: () => {
        router.push('/jobs');
        setActiveAction('search');
      }
    },
    {
      id: 'ai-match',
      icon: SparklesIcon,
      label: 'AI Match',
      gradient: 'from-green-500 to-teal-500',
      hoverGradient: 'from-green-600 to-teal-600',
      action: () => {
        router.push('/ai-match');
        setActiveAction('ai-match');
      }
    },
    {
      id: 'auto-apply',
      icon: RocketLaunchIcon,
      label: 'Auto Apply',
      gradient: 'from-orange-500 to-red-500',
      hoverGradient: 'from-orange-600 to-red-600',
      action: () => {
        router.push('/automation');
        setActiveAction('auto-apply');
      }
    },
    {
      id: 'analytics',
      icon: ChartBarIcon,
      label: 'Analytics',
      gradient: 'from-purple-500 to-pink-500',
      hoverGradient: 'from-purple-600 to-pink-600',
      action: () => {
        router.push('/analytics');
        setActiveAction('analytics');
      }
    }
  ];

  const quickActions = [
    {
      id: 'resume',
      icon: DocumentTextIcon,
      label: 'Resume Builder',
      action: () => router.push('/resume')
    },
    {
      id: 'interview',
      icon: AcademicCapIcon,
      label: 'Interview Prep',
      action: () => router.push('/interview-prep')
    },
    {
      id: 'salary',
      icon: CurrencyDollarIcon,
      label: 'Salary Negotiation',
      action: () => router.push('/salary-negotiation')
    },
    {
      id: 'profile',
      icon: UserIcon,
      label: 'Profile Settings',
      action: () => router.push('/profile')
    }
  ];

  const handleActionClick = (action: any) => {
    action.action();
    setIsExpanded(false);
  };

  return (
    <div className={`fixed top-1/2 right-6 z-40 transform -translate-y-1/2 ${className}`}>
      {/* Main Action Buttons */}
      <div className="glass-card p-4 rounded-2xl border border-white/20">
        <div className="space-y-3">
          {actions.map((action, index) => (
            <motion.button
              key={action.id}
              onClick={() => handleActionClick(action)}
              className={`w-12 h-12 bg-gradient-to-r ${action.gradient} rounded-xl flex items-center justify-center text-white hover:${action.hoverGradient} transition-all duration-200 shadow-lg`}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <action.icon className="w-5 h-5" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Expand Button */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`mt-4 w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white shadow-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ rotate: isExpanded ? 45 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <AnimatePresence mode="wait">
          {isExpanded ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <XMarkIcon className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChatBubbleLeftRightIcon className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Expanded Quick Actions */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full right-0 mt-4 w-64 glass-card rounded-2xl border border-white/20 p-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="p-1 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <CloseIcon className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => (
                  <motion.button
                    key={action.id}
                    onClick={() => {
                      action.action();
                      setIsExpanded(false);
                    }}
                    className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors text-left"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <action.icon className="w-5 h-5 text-blue-400" />
                    <span className="text-sm text-white">{action.label}</span>
                  </motion.button>
                ))}
              </div>

              {/* AI Status */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center space-x-3">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-3 h-3 bg-green-400 rounded-full"
                  />
                  <span className="text-sm text-green-300">AI Ready</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  All AI services are active and ready to help
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FloatingActionButtons;


