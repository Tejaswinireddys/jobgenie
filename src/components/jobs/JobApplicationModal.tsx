import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BriefcaseIcon,
  SparklesIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XMarkIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';
import ResumeGenerator from '../resume/ResumeGenerator';
import api from '@/lib/api';

interface JobApplicationModalProps {
  job: {
    id: string;
    title: string;
    company: string;
    location: string;
    description: string;
  };
  onClose: () => void;
  onApplicationSubmitted?: (application: any) => void;
}

interface ApplicationResult {
  success: boolean;
  application?: any;
  resume?: any;
  atsScore?: number;
  message?: string;
  error?: string;
}

export default function JobApplicationModal({ 
  job, 
  onClose, 
  onApplicationSubmitted 
}: JobApplicationModalProps) {
  const [isApplying, setIsApplying] = useState(false);
  const [showResumeGenerator, setShowResumeGenerator] = useState(false);
  const [applicationMode, setApplicationMode] = useState<'manual' | 'ai'>('ai');
  const [result, setResult] = useState<ApplicationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleApplyWithAI = async () => {
    try {
      setIsApplying(true);
      setError(null);
      setResult(null);

      const data = await api.applyToJob(job.id, {
        useAI: true
      });

      if (data.success) {
        setResult(data);
        onApplicationSubmitted?.(data.data);
      } else {
        setError(data.error || 'Failed to submit application');
      }
    } catch (err: any) {
      setError(err.error || 'An error occurred while submitting the application');
      console.error('Error applying for job:', err);
    } finally {
      setIsApplying(false);
    }
  };

  const handleManualApply = async () => {
    try {
      setIsApplying(true);
      setError(null);
      setResult(null);

      const data = await api.applyToJob(job.id, {
        useAI: false
      });

      if (data.success) {
        setResult(data);
        onApplicationSubmitted?.(data.data);
      } else {
        setError(data.error || 'Failed to submit application');
      }
    } catch (err: any) {
      setError(err.error || 'An error occurred while submitting the application');
      console.error('Error applying for job:', err);
    } finally {
      setIsApplying(false);
    }
  };

  const handleResumeGenerated = (resume: any) => {
    setShowResumeGenerator(false);
    // Optionally auto-apply with the generated resume
    // handleApplyWithAI();
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Improvement';
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-xl flex items-center justify-center">
                <BriefcaseIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Apply for Job</h2>
                <p className="text-sm text-gray-600">
                  {job.title} at {job.company}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <XMarkIcon className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="p-6">
            {!result ? (
              /* Application Options */
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <SparklesIcon className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-blue-900">Choose Application Method</h3>
                      <p className="text-sm text-blue-700 mt-1">
                        Select how you'd like to apply for this position. AI-powered applications 
                        automatically optimize your resume and handle the application process.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Application Mode Selection */}
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* AI Application */}
                    <div
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                        applicationMode === 'ai'
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setApplicationMode('ai')}
                    >
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                          <SparklesIcon className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="font-semibold text-gray-900">AI-Powered Application</h3>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        Automatically generate an optimized resume and apply with AI assistance
                      </p>
                      <ul className="text-xs text-gray-500 space-y-1">
                        <li>• AI-optimized resume generation</li>
                        <li>• ATS-friendly formatting</li>
                        <li>• Automatic form filling</li>
                        <li>• Email confirmation</li>
                      </ul>
                    </div>

                    {/* Manual Application */}
                    <div
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                        applicationMode === 'manual'
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setApplicationMode('manual')}
                    >
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-gray-500 to-gray-600 rounded-lg flex items-center justify-center">
                          <DocumentTextIcon className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="font-semibold text-gray-900">Manual Application</h3>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        Use your existing resume and apply manually
                      </p>
                      <ul className="text-xs text-gray-500 space-y-1">
                        <li>• Use existing resume</li>
                        <li>• Manual form completion</li>
                        <li>• Standard application process</li>
                        <li>• Basic confirmation</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <ExclamationTriangleIcon className="w-5 h-5 text-red-600 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-red-900">Error</h3>
                        <p className="text-sm text-red-700 mt-1">{error}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  
                  {applicationMode === 'ai' ? (
                    <button
                      onClick={handleApplyWithAI}
                      disabled={isApplying}
                      className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                    >
                      {isApplying ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Applying...</span>
                        </>
                      ) : (
                        <>
                          <SparklesIcon className="w-4 h-4" />
                          <span>Apply with AI</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      onClick={handleManualApply}
                      disabled={isApplying}
                      className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                    >
                      {isApplying ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Applying...</span>
                        </>
                      ) : (
                        <>
                          <ArrowRightIcon className="w-4 h-4" />
                          <span>Apply Manually</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Success Result */
              <div className="space-y-6">
                {/* Success Message */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircleIcon className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-green-900">Application Submitted Successfully!</h3>
                      <p className="text-sm text-green-700 mt-1">{result.message}</p>
                    </div>
                  </div>
                </div>

                {/* ATS Score (if AI was used) */}
                {result.atsScore !== undefined && (
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Resume Optimization Score</h3>
                    <div className="flex items-center space-x-4">
                      <div className={`px-4 py-2 rounded-full font-bold text-lg ${getScoreColor(result.atsScore)}`}>
                        {result.atsScore}/100
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{getScoreLabel(result.atsScore)}</p>
                        <p className="text-sm text-gray-600">
                          Your resume was optimized for this position
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Application Details */}
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Details</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Application ID:</span>
                      <span className="font-medium">{result.application?.id || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className="font-medium text-green-600">Submitted</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Applied At:</span>
                      <span className="font-medium">
                        {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Resume Generator Modal */}
      <AnimatePresence>
        {showResumeGenerator && (
          <ResumeGenerator
            jobId={job.id}
            jobTitle={job.title}
            company={job.company}
            onResumeGenerated={handleResumeGenerated}
            onClose={() => setShowResumeGenerator(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}


