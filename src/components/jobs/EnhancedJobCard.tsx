import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import {
  BuildingOfficeIcon,
  MapPinIcon,
  ClockIcon,
  CurrencyDollarIcon,
  StarIcon,
  CheckCircleIcon,
  SparklesIcon,
  DocumentTextIcon,
  EyeIcon,
  BookmarkIcon,
  ShareIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  LinkIcon,
} from '@heroicons/react/24/outline';
import {
  StarIcon as StarSolidIcon,
  BookmarkIcon as BookmarkSolidIcon,
} from '@heroicons/react/24/solid';

interface Job {
  id: string;
  title: string;
  company_name: string;
  location: string;
  description: string;
  job_type: string;
  experience_level?: string;
  min_salary?: number;
  max_salary?: number;
  salary_currency?: string;
  is_remote?: boolean;
  posted_at: string;
  source_url?: string;
  skills?: string;
  benefits?: string;
  requirements?: string;
  is_featured?: boolean;
}

interface EnhancedJobCardProps {
  job: Job;
  onApply: (job: Job, mode: 'ai' | 'manual') => void;
  onSave?: (jobId: string) => void;
  onShare?: (job: Job) => void;
  onViewDetails?: (job: Job) => void;
  hasApplied?: boolean;
  isSaved?: boolean;
  className?: string;
}

export default function EnhancedJobCard({
  job,
  onApply,
  onSave,
  onShare,
  onViewDetails,
  hasApplied = false,
  isSaved = false,
  className = '',
}: EnhancedJobCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleApply = async (mode: 'ai' | 'manual') => {
    setIsLoading(true);
    try {
      await onApply(job, mode);
    } finally {
      setIsLoading(false);
    }
  };

  const formatSalaryRange = () => {
    if (!job.min_salary || !job.max_salary) return null;
    const currency = job.salary_currency || '$';
    return `${currency}${job.min_salary.toLocaleString()} - ${currency}${job.max_salary.toLocaleString()}`;
  };

  const getExperienceLevel = () => {
    const level = job.experience_level?.toLowerCase();
    const levelMap: { [key: string]: { label: string; color: string } } = {
      'entry': { label: 'Entry Level', color: 'bg-green-100 text-green-800' },
      'mid': { label: 'Mid Level', color: 'bg-blue-100 text-blue-800' },
      'senior': { label: 'Senior Level', color: 'bg-purple-100 text-purple-800' },
      'executive': { label: 'Executive', color: 'bg-red-100 text-red-800' },
    };
    return levelMap[level || ''] || { label: level || 'Not specified', color: 'bg-gray-100 text-gray-800' };
  };

  const skills = job.skills ? job.skills.split(',').map(s => s.trim()).filter(Boolean) : [];
  const salaryRange = formatSalaryRange();
  const experienceLevel = getExperienceLevel();
  const postedTime = formatDistanceToNow(new Date(job.posted_at), { addSuffix: true });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden group ${className}`}
    >
      {/* Quick Info Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-3 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm">
            <span className="flex items-center text-blue-700 font-medium">
              <ClockIcon className="w-4 h-4 mr-1" />
              {postedTime}
            </span>
            {salaryRange && (
              <span className="flex items-center text-green-700 font-medium">
                <CurrencyDollarIcon className="w-4 h-4 mr-1" />
                {salaryRange}
              </span>
            )}
            {job.is_featured && (
              <span className="flex items-center text-yellow-700 font-medium bg-yellow-100 px-2 py-1 rounded-full text-xs">
                <StarSolidIcon className="w-3 h-3 mr-1" />
                Featured
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onSave?.(job.id)}
              className={`p-2 rounded-full transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                isSaved 
                  ? 'text-yellow-500 bg-yellow-100 hover:bg-yellow-200' 
                  : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50'
              }`}
              aria-label={isSaved ? 'Remove from saved jobs' : 'Save job'}
            >
              {isSaved ? (
                <BookmarkSolidIcon className="w-4 h-4" />
              ) : (
                <BookmarkIcon className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={() => onShare?.(job)}
              className="p-2 rounded-full text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              aria-label="Share job"
            >
              <ShareIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Job Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <button
              onClick={() => onViewDetails?.(job)}
              className="text-left w-full group/title focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
            >
              <h3 className="text-xl font-bold text-gray-900 group-hover/title:text-blue-600 transition-colors mb-2 line-clamp-2">
                {job.title}
              </h3>
            </button>
            
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                <BuildingOfficeIcon className="w-4 h-4 mr-1" />
                {job.company_name}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                <MapPinIcon className="w-4 h-4 mr-1" />
                {job.location}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                {job.job_type}
              </span>
              {job.is_remote && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                  🌍 Remote
                </span>
              )}
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${experienceLevel.color}`}>
                {experienceLevel.label}
              </span>
            </div>
          </div>
        </div>

        {/* Description Preview */}
        <div className="mb-6">
          <p className="text-gray-700 text-sm leading-relaxed line-clamp-2">
            {job.description && job.description.trim() && job.description.length > 20 
              ? job.description 
              : `${job.title} position at ${job.company_name} in ${job.location}. Click to view full details on the company's website.`
            }
          </p>
          {(job.description?.length > 200 || skills.length > 0 || job.requirements || job.benefits) && (
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium mt-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
            >
              {showDetails ? (
                <>
                  <span>Show less</span>
                  <ChevronUpIcon className="w-4 h-4 ml-1" />
                </>
              ) : (
                <>
                  <span>Show more details</span>
                  <ChevronDownIcon className="w-4 h-4 ml-1" />
                </>
              )}
            </button>
          )}
        </div>

        {/* Expandable Details */}
        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-gray-100 pt-4 mb-6 overflow-hidden"
            >
              <div className="space-y-4 text-sm">
                {job.requirements && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
                    <p className="text-gray-600 leading-relaxed">{job.requirements}</p>
                  </div>
                )}
                
                {skills.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {skills.slice(0, 8).map((skill, index) => (
                        <span 
                          key={index} 
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                      {skills.length > 8 && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-lg text-xs">
                          +{skills.length - 8} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {job.benefits && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Benefits:</h4>
                    <p className="text-gray-600 leading-relaxed">{job.benefits}</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {hasApplied ? (
              <div className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-800 rounded-lg">
                <CheckCircleIcon className="w-5 h-5" />
                <span className="font-medium">Applied</span>
              </div>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={() => handleApply('ai')}
                  disabled={isLoading}
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-medium disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Applying...</span>
                    </>
                  ) : (
                    <>
                      <SparklesIcon className="w-5 h-5" />
                      <span>Quick Apply</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => handleApply('manual')}
                  disabled={isLoading}
                  className="flex items-center space-x-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  <DocumentTextIcon className="w-4 h-4" />
                  <span>Manual</span>
                </button>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-3 text-sm">
            {job.source_url && (
              <a
                href={job.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
              >
                <LinkIcon className="w-4 h-4" />
                <span>View Details</span>
              </a>
            )}
            <button
              onClick={() => onViewDetails?.(job)}
              className="flex items-center space-x-1 text-gray-600 hover:text-gray-800 font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded"
            >
              <EyeIcon className="w-4 h-4" />
              <span>More Info</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}