import React from 'react';
import {
  BriefcaseIcon,
  DocumentTextIcon,
  MagnifyingGlassIcon,
  SparklesIcon,
  AdjustmentsHorizontalIcon,
  BellIcon,
  UserIcon,
  GlobeAltIcon,
  HeartIcon,
} from '@heroicons/react/24/outline';

interface EmptyStateAction {
  label: string;
  onClick: () => void;
  primary?: boolean;
  icon?: React.ComponentType<any>;
}

interface EmptyStateProps {
  type: 'noJobs' | 'noApplications' | 'noSearchResults' | 'noSavedJobs';
  searchTerm?: string;
  onAction: (actionType: string) => void;
  className?: string;
}

export default function EmptyState({ type, searchTerm, onAction, className = '' }: EmptyStateProps) {
  const emptyStates = {
    noJobs: {
      icon: BriefcaseIcon,
      title: 'No jobs available yet',
      description: 'We\'re constantly adding new opportunities. Check back soon or set up job alerts to be notified of new postings.',
      illustration: '💼',
      actions: [
        { 
          label: 'Upload Resume', 
          onClick: () => onAction('resume'), 
          primary: true, 
          icon: DocumentTextIcon 
        },
        { 
          label: 'Set Job Alerts', 
          onClick: () => onAction('alert'), 
          icon: BellIcon 
        },
        { 
          label: 'Browse All Categories', 
          onClick: () => onAction('browse'), 
          icon: GlobeAltIcon 
        }
      ]
    },
    noSearchResults: {
      icon: MagnifyingGlassIcon,
      title: searchTerm ? 'No jobs match your search' : 'No search results',
      description: searchTerm 
        ? `We couldn't find any positions matching "${searchTerm}". Try adjusting your search terms or filters to discover more opportunities.`
        : 'Try adjusting your search criteria to find more relevant job opportunities.',
      illustration: '🔍',
      actions: [
        { 
          label: 'Clear Search', 
          onClick: () => onAction('clear'), 
          primary: true, 
          icon: MagnifyingGlassIcon 
        },
        { 
          label: 'Adjust Filters', 
          onClick: () => onAction('filters'), 
          icon: AdjustmentsHorizontalIcon 
        },
        { 
          label: 'Set Job Alert', 
          onClick: () => onAction('alert'), 
          icon: BellIcon 
        }
      ]
    },
    noApplications: {
      icon: DocumentTextIcon,
      title: 'No applications yet',
      description: 'Start applying to jobs to track your progress and get AI-powered insights. Our system helps optimize your applications for better results.',
      illustration: '📄',
      actions: [
        { 
          label: 'Browse Jobs', 
          onClick: () => onAction('browse'), 
          primary: true, 
          icon: BriefcaseIcon 
        },
        { 
          label: 'AI Job Match', 
          onClick: () => onAction('match'), 
          icon: SparklesIcon 
        },
        { 
          label: 'Upload Resume', 
          onClick: () => onAction('resume'), 
          icon: DocumentTextIcon 
        }
      ]
    },
    noSavedJobs: {
      icon: HeartIcon,
      title: 'No saved jobs yet',
      description: 'Save interesting job opportunities to review later. Build your personal job collection and apply when you\'re ready.',
      illustration: '❤️',
      actions: [
        { 
          label: 'Browse Jobs', 
          onClick: () => onAction('browse'), 
          primary: true, 
          icon: BriefcaseIcon 
        },
        { 
          label: 'AI Recommendations', 
          onClick: () => onAction('recommendations'), 
          icon: SparklesIcon 
        },
        { 
          label: 'Set Preferences', 
          onClick: () => onAction('preferences'), 
          icon: UserIcon 
        }
      ]
    }
  };

  const config = emptyStates[type];
  
  if (!config) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center ${className}`}
    >
      {/* Illustration */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="relative mb-8"
      >
        <div className="w-24 h-24 bg-gradient-to-br from-blue-100 via-purple-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 animate-pulse" />
          <config.icon className="w-12 h-12 text-blue-600 relative z-10" />
        </div>
        <div className="text-4xl mb-2" role="img" aria-hidden="true">
          {config.illustration}
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="max-w-md mx-auto mb-8"
      >
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          {config.title}
        </h3>
        <p className="text-gray-600 leading-relaxed">
          {config.description}
        </p>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-wrap justify-center gap-3"
      >
        {config.actions.map((action, index) => (
          <button
            key={index}
            onClick={action.onClick}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              action.primary 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl focus:ring-blue-500'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-500'
            }`}
          >
            {action.icon && <action.icon className="w-5 h-5" />}
            <span>{action.label}</span>
          </button>
        ))}
      </motion.div>

      {/* Additional Help Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 pt-6 border-t border-gray-100"
      >
        <p className="text-sm text-gray-500">
          Need help getting started? 
          <button 
            onClick={() => onAction('help')}
            className="text-blue-600 hover:text-blue-800 font-medium ml-1 underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
          >
            Contact our support team
          </button>
        </p>
      </motion.div>
    </motion.div>
  );
}