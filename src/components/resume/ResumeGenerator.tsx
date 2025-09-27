import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SparklesIcon,
  DocumentTextIcon,
  ArrowDownTrayIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

interface ResumeGeneratorProps {
  jobId: string;
  jobTitle: string;
  company: string;
  onResumeGenerated?: (resume: any) => void;
  onClose?: () => void;
}

interface GenerationResult {
  success: boolean;
  resume?: any;
  atsScore?: number;
  improvements?: string[];
  jobKeywords?: any;
  message?: string;
  error?: string;
}

export default function ResumeGenerator({ 
  jobId, 
  jobTitle, 
  company, 
  onResumeGenerated, 
  onClose 
}: ResumeGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [customName, setCustomName] = useState('');
  const [refinementType, setRefinementType] = useState('general');
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateResume = async () => {
    try {
      setIsGenerating(true);
      setError(null);
      setResult(null);

      const response = await fetch(`/api/jobs/${jobId}/generate-resume`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customName: customName || `${company}_Resume`
        }),
      });

      const data = await response.json();

      if (data.success) {
        setResult(data);
        onResumeGenerated?.(data.resume);
      } else {
        setError(data.error || 'Failed to generate resume');
      }
    } catch (err) {
      setError('An error occurred while generating the resume');
      console.error('Error generating resume:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefineResume = async () => {
    if (!result?.resume?.id) return;

    try {
      setIsRefining(true);
      setError(null);

      const response = await fetch(`/api/resumes/${result.resume.id}/refine`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          refinementType
        }),
      });

      const data = await response.json();

      if (data.success) {
        setResult(prev => prev ? { ...prev, ...data } : data);
      } else {
        setError(data.error || 'Failed to refine resume');
      }
    } catch (err) {
      setError('An error occurred while refining the resume');
      console.error('Error refining resume:', err);
    } finally {
      setIsRefining(false);
    }
  };

  const handleDownloadResume = async () => {
    if (!result?.resume?.id) return;

    try {
      const response = await fetch(`/api/resumes/${result.resume.id}/download`);
      
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = result.resume.original_filename || 'resume.txt';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (err) {
      console.error('Error downloading resume:', err);
    }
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <SparklesIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">AI Resume Generator</h2>
              <p className="text-sm text-gray-600">
                Optimizing resume for {jobTitle} at {company}
              </p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <XMarkIcon className="w-5 h-5 text-gray-500" />
            </button>
          )}
        </div>

        <div className="p-6">
          {!result ? (
            /* Generation Form */
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <SparklesIcon className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-blue-900">AI-Powered Resume Optimization</h3>
                    <p className="text-sm text-blue-700 mt-1">
                      Our AI will analyze the job description and optimize your resume to match the requirements, 
                      improving your chances of passing ATS systems and getting noticed by recruiters.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Resume Name (Optional)
                </label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder={`${company}_Resume`}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Leave empty to use company name as default
                </p>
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

              <div className="flex justify-end space-x-3">
                {onClose && (
                  <button
                    onClick={onClose}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                )}
                <button
                  onClick={handleGenerateResume}
                  disabled={isGenerating}
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {isGenerating ? (
                    <>
                      <ArrowPathIcon className="w-4 h-4 animate-spin" />
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <SparklesIcon className="w-4 h-4" />
                      <span>Generate Resume</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* Results */
            <div className="space-y-6">
              {/* Success Message */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <CheckCircleIcon className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-green-900">Resume Generated Successfully!</h3>
                    <p className="text-sm text-green-700 mt-1">{result.message}</p>
                  </div>
                </div>
              </div>

              {/* ATS Score */}
              {result.atsScore !== undefined && (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">ATS Optimization Score</h3>
                  <div className="flex items-center space-x-4">
                    <div className={`px-4 py-2 rounded-full font-bold text-lg ${getScoreColor(result.atsScore)}`}>
                      {result.atsScore}/100
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{getScoreLabel(result.atsScore)}</p>
                      <p className="text-sm text-gray-600">
                        Your resume is optimized for Applicant Tracking Systems
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Improvements */}
              {result.improvements && result.improvements.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Optimization Suggestions</h3>
                  <ul className="space-y-2">
                    {result.improvements.map((improvement, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-gray-700">{improvement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Refinement Options */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Refine Resume</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Refinement Type
                    </label>
                    <select
                      value={refinementType}
                      onChange={(e) => setRefinementType(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="general">General Optimization</option>
                      <option value="keywords">Add More Keywords</option>
                      <option value="achievements">Enhance Achievements</option>
                      <option value="tone">Improve Professional Tone</option>
                    </select>
                  </div>
                  
                  <button
                    onClick={handleRefineResume}
                    disabled={isRefining}
                    className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {isRefining ? (
                      <>
                        <ArrowPathIcon className="w-4 h-4 animate-spin" />
                        <span>Refining...</span>
                      </>
                    ) : (
                      <>
                        <ArrowPathIcon className="w-4 h-4" />
                        <span>Refine More</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3">
                <button
                  onClick={handleDownloadResume}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <ArrowDownTrayIcon className="w-4 h-4" />
                  <span>Download Resume</span>
                </button>
                {onClose && (
                  <button
                    onClick={onClose}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Close
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}


