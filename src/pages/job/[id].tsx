import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import Layout from '@/components/layout/Layout';
import JobApplicationModal from '@/components/jobs/JobApplicationModal';
import ResumeGenerator from '@/components/resume/ResumeGenerator';
import { api } from '@/lib/api';
import {
  ArrowLeftIcon,
  MapPinIcon,
  BuildingOfficeIcon,
  ClockIcon,
  CurrencyDollarIcon,
  BriefcaseIcon,
  StarIcon,
  EyeIcon,
  ArrowRightIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';

interface Job {
  id: string;
  title: string;
  company_name: string;
  location: string;
  job_type: string;
  experience_level?: string;
  is_remote: boolean;
  min_salary?: number;
  max_salary?: number;
  description?: string;
  requirements?: string[];
  skills_required?: string[];
  benefits?: string[];
  source_url?: string;
  posted_date?: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export default function JobDetails() {
  const router = useRouter();
  const { id } = router.query;
  const { user, loading: authLoading } = useAuth();
  
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showResumeGenerator, setShowResumeGenerator] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    if (id && typeof id === 'string') {
      fetchJobDetails(id);
    }
  }, [id]);

  const fetchJobDetails = async (jobId: string) => {
    try {
      setLoading(true);
      const response = await api.getJobById(jobId);
      
      if (response.success) {
        setJob(response.data);
        setHasApplied(response.hasApplied || false);
      } else {
        throw new Error(response.error || 'Failed to fetch job details');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (!user) {
      router.push('/login');
      return;
    }
    setShowApplicationModal(true);
  };

  const handleGenerateResume = () => {
    if (!user) {
      router.push('/login');
      return;
    }
    setShowResumeGenerator(true);
  };

  const handleCloseApplicationModal = () => {
    setShowApplicationModal(false);
  };

  const handleApplicationSubmitted = () => {
    setShowApplicationModal(false);
    setHasApplied(true);
    // Optionally show success message
  };

  const handleCloseResumeGenerator = () => {
    setShowResumeGenerator(false);
  };

  const handleResumeGenerated = () => {
    setShowResumeGenerator(false);
    // Optionally show success message
  };

  // Helper function to check if URL is a general company job board (not specific job)
  const isGeneralJobBoardUrl = (url: string, companyName: string) => {
    if (!url || !companyName) return false;
    
    const lowerUrl = url.toLowerCase();
    const lowerCompany = companyName.toLowerCase();
    
    // Check for Ashby general URLs (no job ID)
    if (lowerUrl.includes('jobs.ashbyhq.com') && lowerUrl.endsWith(`/${lowerCompany}`)) {
      return true;
    }
    
    // Check for other general patterns
    if (lowerUrl.includes(lowerCompany) && !lowerUrl.includes('/job/') && !lowerUrl.includes('/jobs/')) {
      return true;
    }
    
    return false;
  };

  if (authLoading || loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  if (error || !job) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <ExclamationTriangleIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Job Not Found</h1>
            <p className="text-gray-600 mb-4">{error || 'The job you are looking for does not exist.'}</p>
            <button
              onClick={() => router.push('/dashboard')}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <button
                onClick={() => router.back()}
                className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeftIcon className="w-5 h-5" />
                <span>Back</span>
              </button>
              
              <div className="flex items-center space-x-4">
                {hasApplied ? (
                  <div className="flex items-center space-x-2 text-sm text-green-600">
                    <CheckCircleIcon className="w-5 h-5" />
                    <span>Applied</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={handleGenerateResume}
                      className="inline-flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <DocumentTextIcon className="w-4 h-4" />
                      <span>Generate Resume</span>
                    </button>
                    <button
                      onClick={handleApply}
                      className="inline-flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <span>Apply Now</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Job Details */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-8"
              >
                {/* Job Header */}
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
                  <div className="flex items-center space-x-4 text-gray-600">
                    <div className="flex items-center space-x-1">
                      <BuildingOfficeIcon className="w-5 h-5" />
                      <span>{job.company_name}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPinIcon className="w-5 h-5" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <ClockIcon className="w-5 h-5" />
                      <span>{job.posted_date ? new Date(job.posted_date).toLocaleDateString() : 'Date not specified'}</span>
                    </div>
                  </div>
                </div>

                {/* Job Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <BriefcaseIcon className="w-6 h-6 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Employment Type</p>
                      <p className="font-medium text-gray-900">{job.job_type}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <StarIcon className="w-6 h-6 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Experience Level</p>
                      <p className="font-medium text-gray-900">{job.experience_level}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <EyeIcon className="w-6 h-6 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Remote Type</p>
                      <p className="font-medium text-gray-900">{job.is_remote ? 'Remote' : 'On-site'}</p>
                    </div>
                  </div>
                  
                  {(job.min_salary || job.max_salary) && (
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <CurrencyDollarIcon className="w-6 h-6 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-600">Salary Range</p>
                        <p className="font-medium text-gray-900">
                          {job.min_salary && job.max_salary
                            ? `$${job.min_salary.toLocaleString()} - $${job.max_salary.toLocaleString()}`
                            : job.min_salary
                            ? `$${job.min_salary.toLocaleString()}+`
                            : `Up to $${job.max_salary?.toLocaleString()}`}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Job Description */}
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h2>
                  {job.description && job.description.trim() && job.description.length > 20 && !job.description.includes('Please visit the original URL') ? (
                    <div className="prose prose-gray max-w-none">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{job.description}</p>
                    </div>
                  ) : (
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
                      <div className="text-center">
                        <BriefcaseIcon className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                        <p className="text-gray-600 mb-4">
                          The detailed job description is available on the company's careers page. 
                          Click below to view the full posting with requirements, responsibilities, and application instructions.
                        </p>
                        {job.source_url && (
                          isGeneralJobBoardUrl(job.source_url, job.company_name) ? (
                            <div className="text-center">
                              <p className="text-gray-600 mb-4">
                                Search for "<strong>{job.title}</strong>" on {job.company_name}'s job board to find the specific posting and full job description.
                              </p>
                              <a
                                href={job.source_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                              >
                                <LinkIcon className="w-4 h-4" />
                                <span className="font-semibold">Search on {job.company_name} Jobs</span>
                              </a>
                            </div>
                          ) : (
                            <a
                              href={job.source_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                            >
                              <LinkIcon className="w-4 h-4" />
                              <span className="font-semibold">View Full Job Description</span>
                            </a>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Requirements */}
                {job.requirements && job.requirements.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Requirements</h2>
                    <ul className="space-y-2">
                      {job.requirements.map((requirement, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{requirement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Skills */}
                {job.skills_required && job.skills_required.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Required Skills</h2>
                    <div className="flex flex-wrap gap-2">
                      {job.skills_required.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Benefits */}
                {job.benefits && job.benefits.length > 0 && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Benefits</h2>
                    <ul className="space-y-2">
                      {job.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-8"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                
                <div className="space-y-3">
                  {!hasApplied ? (
                    <>
                      <button
                        onClick={handleGenerateResume}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <DocumentTextIcon className="w-5 h-5" />
                        <span>Generate Resume</span>
                      </button>
                      
                      <button
                        onClick={handleApply}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <span>Apply Now</span>
                        <ArrowRightIcon className="w-5 h-5" />
                      </button>
                    </>
                  ) : (
                    <div className="text-center py-4">
                      <CheckCircleIcon className="w-12 h-12 text-green-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">You have already applied for this job</p>
                    </div>
                  )}
                </div>

                {job.application_url && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <a
                      href={job.application_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <span>View Original Posting</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {showApplicationModal && (
          <JobApplicationModal
            job={job}
            onClose={handleCloseApplicationModal}
            onApplicationSubmitted={handleApplicationSubmitted}
          />
        )}
      </AnimatePresence>

      {/* Resume Generator Modal */}
      <AnimatePresence>
        {showResumeGenerator && (
          <ResumeGenerator
            job={job}
            onClose={handleCloseResumeGenerator}
            onResumeGenerated={handleResumeGenerated}
          />
        )}
      </AnimatePresence>
    </Layout>
  );
}


