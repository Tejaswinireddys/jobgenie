/**
 * MCP Resume Optimization Tool
 * 
 * AI-powered resume optimization with job-specific recommendations
 */

import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Sparkles, 
  Target, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle,
  Loader,
  Download,
  Eye,
  Zap
} from 'lucide-react';
import { mcpApiClient, ResumeOptimizationResponse } from '../../lib/mcpApi';

interface Resume {
  id: string;
  title: string;
  is_master: boolean;
  created_at: string;
}

interface Job {
  id: string;
  title: string;
  company_name: string;
  location: string;
}

interface ResumeOptimizationToolProps {
  className?: string;
}

export const ResumeOptimizationTool: React.FC<ResumeOptimizationToolProps> = ({ className = '' }) => {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedResume, setSelectedResume] = useState<string>('');
  const [selectedJob, setSelectedJob] = useState<string>('');
  const [optimization, setOptimization] = useState<ResumeOptimizationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mcpEnabled, setMcpEnabled] = useState(false);

  useEffect(() => {
    initializeComponent();
  }, []);

  const initializeComponent = async () => {
    try {
      // Check MCP status
      const status = await mcpApiClient.checkStatus();
      setMcpEnabled(status.data.enabled && status.data.features.resumeOptimization);

      // Load user's resumes and recent jobs
      await Promise.all([loadResumes(), loadJobs()]);
    } catch (error) {
      console.error('Failed to initialize:', error);
    } finally {
      setLoadingData(false);
    }
  };

  const loadResumes = async () => {
    try {
      // Mock API call - replace with actual API
      const mockResumes: Resume[] = [
        { id: '1', title: 'Software Engineer Resume', is_master: true, created_at: '2025-01-01' },
        { id: '2', title: 'Full Stack Developer Resume', is_master: false, created_at: '2025-01-15' },
        { id: '3', title: 'Frontend Specialist Resume', is_master: false, created_at: '2025-01-20' },
      ];
      setResumes(mockResumes);
    } catch (error) {
      console.error('Failed to load resumes:', error);
    }
  };

  const loadJobs = async () => {
    try {
      // Mock API call - replace with actual API
      const mockJobs: Job[] = [
        { id: '1', title: 'Senior Software Engineer', company_name: 'TechCorp', location: 'Remote' },
        { id: '2', title: 'Full Stack Developer', company_name: 'StartupXYZ', location: 'San Francisco' },
        { id: '3', title: 'Frontend Engineer', company_name: 'BigTech Inc', location: 'Seattle' },
      ];
      setJobs(mockJobs);
    } catch (error) {
      console.error('Failed to load jobs:', error);
    }
  };

  const handleOptimize = async () => {
    if (!selectedResume || !selectedJob) {
      setError('Please select both a resume and a job');
      return;
    }

    setLoading(true);
    setError(null);
    setOptimization(null);

    try {
      const result = await mcpApiClient.optimizeResume({
        resumeId: selectedResume,
        jobId: selectedJob
      });
      setOptimization(result);
    } catch (error: any) {
      console.error('Optimization failed:', error);
      setError(error.response?.data?.message || 'Optimization failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 85) return 'bg-green-50 border-green-200';
    if (score >= 70) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  if (loadingData) {
    return (
      <div className={`bg-white rounded-lg shadow-md p-6 border border-gray-200 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-64 mb-6"></div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!mcpEnabled) {
    return (
      <div className={`bg-gray-50 rounded-lg p-6 border border-gray-200 ${className}`}>
        <div className="text-center">
          <AlertCircle className="w-8 h-8 text-gray-400 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Resume Optimization Unavailable</h3>
          <p className="text-gray-600 text-sm">
            AI-powered resume optimization requires enhanced features to be enabled.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-md border border-gray-200 ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Sparkles className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">AI Resume Optimization</h2>
            <p className="text-sm text-gray-600">Optimize your resume for specific job applications</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Selection Form */}
        <div className="space-y-6 mb-8">
          {/* Resume Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Resume to Optimize
            </label>
            <select
              value={selectedResume}
              onChange={(e) => setSelectedResume(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">Choose a resume...</option>
              {resumes.map((resume) => (
                <option key={resume.id} value={resume.id}>
                  {resume.title} {resume.is_master && '(Master)'}
                </option>
              ))}
            </select>
            {resumes.length === 0 && (
              <p className="text-sm text-gray-500 mt-1">
                No resumes found. <a href="/resumes" className="text-purple-600 hover:text-purple-700">Create one here</a>
              </p>
            )}
          </div>

          {/* Job Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Target Job Position
            </label>
            <select
              value={selectedJob}
              onChange={(e) => setSelectedJob(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">Choose a job...</option>
              {jobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title} at {job.company_name} ({job.location})
                </option>
              ))}
            </select>
            {jobs.length === 0 && (
              <p className="text-sm text-gray-500 mt-1">
                No jobs found. <a href="/jobs" className="text-purple-600 hover:text-purple-700">Browse jobs here</a>
              </p>
            )}
          </div>

          {/* Optimize Button */}
          <button
            onClick={handleOptimize}
            disabled={loading || !selectedResume || !selectedJob}
            className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Analyzing Resume...
              </>
            ) : (
              <>
                <Zap className="w-5 h-5" />
                Optimize with AI
              </>
            )}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <p className="text-red-800">{error}</p>
            </div>
          </div>
        )}

        {/* Optimization Results */}
        {optimization && (
          <div className="space-y-6">
            {/* Overall Score */}
            <div className={`rounded-lg p-6 border ${getScoreBgColor(optimization.data.overallScore)}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">ATS Compatibility Score</h3>
                <div className={`text-3xl font-bold ${getScoreColor(optimization.data.overallScore)}`}>
                  {optimization.data.overallScore}/100
                </div>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${
                    optimization.data.overallScore >= 85 ? 'bg-green-500' :
                    optimization.data.overallScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${optimization.data.overallScore}%` }}
                ></div>
              </div>

              <p className="text-gray-700">
                {optimization.data.overallScore >= 85 
                  ? 'Excellent! Your resume is well-optimized for ATS systems.'
                  : optimization.data.overallScore >= 70
                  ? 'Good score, but there\'s room for improvement.'
                  : 'Your resume needs significant optimization for better ATS compatibility.'
                }
              </p>
            </div>

            {/* Critical Improvements */}
            {optimization.data.criticalImprovements.length > 0 && (
              <div className="bg-red-50 rounded-lg p-6 border border-red-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-500" />
                  Critical Improvements Needed
                </h3>
                <div className="space-y-2">
                  {optimization.data.criticalImprovements.map((improvement, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <Target className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-red-800">{improvement}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills to Add */}
            {optimization.data.skillsToAdd.length > 0 && (
              <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  Skills to Add
                </h3>
                <div className="flex flex-wrap gap-2">
                  {optimization.data.skillsToAdd.map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Keywords to Include */}
            {optimization.data.keywordsToInclude.length > 0 && (
              <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-green-500" />
                  Important Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {optimization.data.keywordsToInclude.map((keyword, index) => (
                    <span key={index} className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Section Recommendations */}
            {Object.keys(optimization.data.sectionRecommendations).length > 0 && (
              <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-yellow-500" />
                  Section Improvements
                </h3>
                <div className="space-y-3">
                  {Object.entries(optimization.data.sectionRecommendations).map(([section, recommendation]) => (
                    <div key={section} className="border-l-4 border-yellow-400 pl-4">
                      <h4 className="font-medium text-yellow-900 capitalize">{section}</h4>
                      <p className="text-sm text-yellow-800 mt-1">{recommendation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ATS Optimization Tips */}
            {optimization.data.atsOptimization.length > 0 && (
              <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-500" />
                  ATS Optimization Tips
                </h3>
                <div className="space-y-2">
                  {optimization.data.atsOptimization.map((tip, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-purple-800">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200">
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                <Download className="w-4 h-4" />
                Download Optimized Version
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <Eye className="w-4 h-4" />
                Preview Changes
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <FileText className="w-4 h-4" />
                Save as New Resume
              </button>
            </div>

            {/* AI Provider Info */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                Analysis powered by {optimization.insights.provider} • 
                Confidence: {optimization.insights.confidence}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeOptimizationTool;