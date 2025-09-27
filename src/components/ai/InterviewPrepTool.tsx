/**
 * MCP Interview Preparation Tool
 * 
 * AI-powered interview preparation with job-specific questions and insights
 */

import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Sparkles, 
  HelpCircle, 
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Building,
  Star,
  Users,
  Loader,
  Copy,
  BookOpen
} from 'lucide-react';
import { mcpApiClient, InterviewPrepResponse } from '../../lib/mcpApi';

interface Job {
  id: string;
  title: string;
  company_name: string;
  location: string;
  description?: string;
}

interface InterviewPrepToolProps {
  className?: string;
}

export const InterviewPrepTool: React.FC<InterviewPrepToolProps> = ({ className = '' }) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<string>('');
  const [preparation, setPreparation] = useState<InterviewPrepResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mcpEnabled, setMcpEnabled] = useState(false);
  const [activeTab, setActiveTab] = useState<'questions' | 'company' | 'tips'>('questions');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    initializeComponent();
  }, []);

  const initializeComponent = async () => {
    try {
      // Check MCP status
      const status = await mcpApiClient.checkStatus();
      setMcpEnabled(status.data.enabled && status.data.features.interviewPrep);

      // Load recent jobs or applications
      await loadJobs();
    } catch (error) {
      console.error('Failed to initialize:', error);
    } finally {
      setLoadingData(false);
    }
  };

  const loadJobs = async () => {
    try {
      // Mock API call - replace with actual API to get user's applied jobs
      const mockJobs: Job[] = [
        { 
          id: '1', 
          title: 'Senior Software Engineer', 
          company_name: 'TechCorp', 
          location: 'Remote',
          description: 'We are looking for a senior software engineer with React and Node.js experience...'
        },
        { 
          id: '2', 
          title: 'Full Stack Developer', 
          company_name: 'StartupXYZ', 
          location: 'San Francisco',
          description: 'Join our fast-growing startup as a full stack developer...'
        },
        { 
          id: '3', 
          title: 'Frontend Engineer', 
          company_name: 'BigTech Inc', 
          location: 'Seattle',
          description: 'We need a frontend engineer to work on our user-facing products...'
        },
      ];
      setJobs(mockJobs);
    } catch (error) {
      console.error('Failed to load jobs:', error);
    }
  };

  const handlePrepare = async () => {
    if (!selectedJob) {
      setError('Please select a job to prepare for');
      return;
    }

    setLoading(true);
    setError(null);
    setPreparation(null);

    try {
      const result = await mcpApiClient.getInterviewPrep({
        jobId: selectedJob
      });
      setPreparation(result);
    } catch (error: any) {
      console.error('Interview prep failed:', error);
      setError(error.response?.data?.message || 'Failed to generate interview preparation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  const selectedJobData = jobs.find(job => job.id === selectedJob);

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
          <h3 className="text-lg font-medium text-gray-900 mb-2">Interview Prep Unavailable</h3>
          <p className="text-gray-600 text-sm">
            AI-powered interview preparation requires enhanced features to be enabled.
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
          <div className="p-2 bg-blue-100 rounded-lg">
            <MessageSquare className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">AI Interview Preparation</h2>
            <p className="text-sm text-gray-600">Get personalized interview questions and company insights</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Job Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Job to Prepare For
          </label>
          <select
            value={selectedJob}
            onChange={(e) => setSelectedJob(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              No jobs found. <a href="/jobs" className="text-blue-600 hover:text-blue-700">Browse jobs here</a>
            </p>
          )}
        </div>

        {/* Generate Button */}
        <button
          onClick={handlePrepare}
          disabled={loading || !selectedJob}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 mb-6"
        >
          {loading ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Preparing Interview Materials...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Interview Prep
            </>
          )}
        </button>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <p className="text-red-800">{error}</p>
            </div>
          </div>
        )}

        {/* Job Context */}
        {selectedJobData && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-start gap-3">
              <Building className="w-5 h-5 text-gray-600 mt-0.5" />
              <div>
                <h3 className="font-medium text-gray-900">{selectedJobData.title}</h3>
                <p className="text-gray-600 text-sm">{selectedJobData.company_name} • {selectedJobData.location}</p>
                {selectedJobData.description && (
                  <p className="text-gray-700 text-sm mt-2">{selectedJobData.description.substring(0, 200)}...</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Interview Preparation Results */}
        {preparation && (
          <div className="space-y-6">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab('questions')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'questions'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <HelpCircle className="w-4 h-4 inline mr-2" />
                  Interview Questions
                </button>
                <button
                  onClick={() => setActiveTab('company')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'company'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Building className="w-4 h-4 inline mr-2" />
                  Company Insights
                </button>
                <button
                  onClick={() => setActiveTab('tips')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'tips'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Lightbulb className="w-4 h-4 inline mr-2" />
                  Preparation Tips
                </button>
              </nav>
            </div>

            {/* Questions Tab */}
            {activeTab === 'questions' && (
              <div className="space-y-6">
                {/* Common Questions */}
                {preparation.data.commonQuestions.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <HelpCircle className="w-5 h-5 text-blue-500" />
                      Common Interview Questions
                    </h3>
                    <div className="space-y-3">
                      {preparation.data.commonQuestions.map((question, index) => (
                        <div key={index} className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                          <div className="flex justify-between items-start">
                            <p className="text-blue-900 font-medium">{question}</p>
                            <button
                              onClick={() => copyToClipboard(question, index)}
                              className="ml-2 p-1 text-blue-600 hover:text-blue-800 transition-colors"
                            >
                              {copiedIndex === index ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Behavioral Questions */}
                {preparation.data.behavioralQuestions.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Users className="w-5 h-5 text-purple-500" />
                      Behavioral Questions (STAR Method)
                    </h3>
                    <div className="space-y-3">
                      {preparation.data.behavioralQuestions.map((question, index) => (
                        <div key={index} className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                          <div className="flex justify-between items-start">
                            <p className="text-purple-900 font-medium">{question}</p>
                            <button
                              onClick={() => copyToClipboard(question, index + 100)}
                              className="ml-2 p-1 text-purple-600 hover:text-purple-800 transition-colors"
                            >
                              {copiedIndex === index + 100 ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Technical Questions */}
                {preparation.data.technicalQuestions.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-green-500" />
                      Technical Questions
                    </h3>
                    <div className="space-y-3">
                      {preparation.data.technicalQuestions.map((question, index) => (
                        <div key={index} className="bg-green-50 rounded-lg p-4 border border-green-200">
                          <div className="flex justify-between items-start">
                            <p className="text-green-900 font-medium">{question}</p>
                            <button
                              onClick={() => copyToClipboard(question, index + 200)}
                              className="ml-2 p-1 text-green-600 hover:text-green-800 transition-colors"
                            >
                              {copiedIndex === index + 200 ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Questions to Ask */}
                {preparation.data.questionsToAsk.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-orange-500" />
                      Questions You Should Ask
                    </h3>
                    <div className="space-y-3">
                      {preparation.data.questionsToAsk.map((question, index) => (
                        <div key={index} className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                          <div className="flex justify-between items-start">
                            <p className="text-orange-900 font-medium">{question}</p>
                            <button
                              onClick={() => copyToClipboard(question, index + 300)}
                              className="ml-2 p-1 text-orange-600 hover:text-orange-800 transition-colors"
                            >
                              {copiedIndex === index + 300 ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Company Tab */}
            {activeTab === 'company' && (
              <div className="space-y-6">
                {preparation.data.companyTalkingPoints.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Building className="w-5 h-5 text-blue-500" />
                      Company Talking Points
                    </h3>
                    <div className="space-y-3">
                      {preparation.data.companyTalkingPoints.map((point, index) => (
                        <div key={index} className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                          <div className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <p className="text-blue-900">{point}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {preparation.data.achievementsToHighlight.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Star className="w-5 h-5 text-yellow-500" />
                      Achievements to Highlight
                    </h3>
                    <div className="space-y-3">
                      {preparation.data.achievementsToHighlight.map((achievement, index) => (
                        <div key={index} className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                          <div className="flex items-start gap-2">
                            <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                            <p className="text-yellow-900">{achievement}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tips Tab */}
            {activeTab === 'tips' && (
              <div className="space-y-6">
                {preparation.data.preparationTips.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-green-500" />
                      Interview Preparation Tips
                    </h3>
                    <div className="space-y-3">
                      {preparation.data.preparationTips.map((tip, index) => (
                        <div key={index} className="bg-green-50 rounded-lg p-4 border border-green-200">
                          <div className="flex items-start gap-2">
                            <Lightbulb className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <p className="text-green-900">{tip}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* AI Provider Info */}
            <div className="pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                Interview preparation powered by {preparation.insights.provider} • 
                Confidence: {preparation.insights.confidence}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewPrepTool;