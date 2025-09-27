import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import Layout from '@/components/layout/Layout';
import { useRequireAuth } from '@/hooks/useAuth';
import api from '@/lib/api';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import JobApplicationModal from '@/components/jobs/JobApplicationModal';

// Inline icon components
const ArrowLeftIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

const MapPinIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const BriefcaseIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
  </svg>
);

const ClockIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const CurrencyDollarIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
  </svg>
);

const ExternalLinkIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

export default function JobDetailPage() {
  const { user } = useRequireAuth();
  const router = useRouter();
  const { id } = router.query;
  const [showApplicationModal, setShowApplicationModal] = useState(false);

  // Fetch job details
  const { data: jobData, isLoading, error } = useQuery({
    queryKey: ['job', id],
    queryFn: () => api.getJobById(id as string),
    enabled: !!id && !!user,
  });

  const job = jobData?.data;

  const handleApply = () => {
    setShowApplicationModal(true);
  };

  const handleGoBack = () => {
    router.back();
  };

  const getSkillsArray = (skills: any) => {
    if (Array.isArray(skills)) return skills;
    if (typeof skills === 'string') {
      try {
        return JSON.parse(skills);
      } catch {
        return [];
      }
    }
    return [];
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Date not specified';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <Layout
        title="Loading Job - JobGenie"
        description="Loading job details"
        showSidebar={true}
        requireAuth={true}
      >
        <div className="flex justify-center items-center min-h-screen">
          <LoadingSpinner size="lg" text="Loading job details..." />
        </div>
      </Layout>
    );
  }

  if (error || !job) {
    return (
      <Layout
        title="Job Not Found - JobGenie"
        description="The requested job could not be found"
        showSidebar={true}
        requireAuth={true}
      >
        <div className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center">
              <BriefcaseIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h1 className="text-2xl font-semibold text-gray-900 mb-2">Job Not Found</h1>
              <p className="text-gray-600 mb-6">
                The job you're looking for doesn't exist or has been removed.
              </p>
              <button
                onClick={handleGoBack}
                className="btn-primary inline-flex items-center space-x-2"
              >
                <ArrowLeftIcon className="w-4 h-4" />
                <span>Go Back</span>
              </button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const skills = getSkillsArray(job.skills_required);

  return (
    <Layout
      title={`${job.title} at ${job.company_name} - JobGenie`}
      description={job.description?.substring(0, 160) || 'Job details'}
      showSidebar={true}
      requireAuth={true}
    >
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <motion.button
            onClick={handleGoBack}
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Back to Jobs</span>
          </motion.button>

          {/* Job Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8 mb-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <h1 className="heading-2 text-gray-900 mb-2">{job.title}</h1>
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <BriefcaseIcon className="w-5 h-5" />
                    <span className="font-medium">{job.company_name}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPinIcon className="w-5 h-5" />
                    <span>{job.location}</span>
                    {job.is_remote && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Remote
                      </span>
                    )}
                  </div>
                </div>

                {/* Job Meta Info */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  {job.job_type && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      {job.job_type.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}
                    </span>
                  )}
                  {job.experience_level && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                      {job.experience_level.charAt(0).toUpperCase() + job.experience_level.slice(1)} Level
                    </span>
                  )}
                  {job.posted_date && (
                    <div className="flex items-center space-x-1 text-gray-500">
                      <ClockIcon className="w-4 h-4" />
                      <span className="text-sm">Posted {formatDate(job.posted_date)}</span>
                    </div>
                  )}
                </div>

                {/* Salary */}
                {(job.min_salary || job.max_salary) && (
                  <div className="flex items-center space-x-2 mb-4">
                    <CurrencyDollarIcon className="w-5 h-5 text-green-600" />
                    <span className="text-lg font-semibold text-green-600">
                      {job.min_salary && job.max_salary 
                        ? `$${job.min_salary.toLocaleString()} - $${job.max_salary.toLocaleString()}`
                        : job.min_salary 
                        ? `$${job.min_salary.toLocaleString()}+`
                        : `Up to $${job.max_salary.toLocaleString()}`
                      } {job.salary_currency || 'USD'}
                    </span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col space-y-3 lg:ml-8 mt-6 lg:mt-0">
                <button
                  onClick={handleApply}
                  className="btn-primary flex items-center justify-center space-x-2"
                >
                  <BriefcaseIcon className="w-4 h-4" />
                  <span>Apply Now</span>
                </button>
                {job.source_url && (
                  <a
                    href={job.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline flex items-center justify-center space-x-2"
                  >
                    <ExternalLinkIcon className="w-4 h-4" />
                    <span>View Original</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Job Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-card p-6"
              >
                <h2 className="heading-4 text-gray-900 mb-4">Job Description</h2>
                <div className="prose prose-gray max-w-none">
                  <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                    {job.description || 'No description available.'}
                  </div>
                </div>
              </motion.div>

              {/* Requirements */}
              {job.requirements && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="glass-card p-6"
                >
                  <h2 className="heading-4 text-gray-900 mb-4">Requirements</h2>
                  <div className="prose prose-gray max-w-none">
                    <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                      {job.requirements}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Skills */}
              {skills.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="glass-card p-6"
                >
                  <h3 className="heading-4 text-gray-900 mb-4">Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill: string, index: number) => (
                      <span
                        key={index}
                        className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Job Details */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="glass-card p-6"
              >
                <h3 className="heading-4 text-gray-900 mb-4">Job Details</h3>
                <div className="space-y-3">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Company</dt>
                    <dd className="text-sm text-gray-900">{job.company_name}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Location</dt>
                    <dd className="text-sm text-gray-900">{job.location}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Job Type</dt>
                    <dd className="text-sm text-gray-900">
                      {job.job_type?.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()) || 'Not specified'}
                    </dd>
                  </div>
                  {job.experience_level && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Experience Level</dt>
                      <dd className="text-sm text-gray-900">
                        {job.experience_level.charAt(0).toUpperCase() + job.experience_level.slice(1)}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Source</dt>
                    <dd className="text-sm text-gray-900">
                      {job.source?.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()) || 'JobGenie'}
                    </dd>
                  </div>
                </div>
              </motion.div>

              {/* Benefits */}
              {job.benefits && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="glass-card p-6"
                >
                  <h3 className="heading-4 text-gray-900 mb-4">Benefits</h3>
                  <div className="prose prose-gray max-w-none">
                    <div className="whitespace-pre-wrap text-gray-700 text-sm leading-relaxed">
                      {job.benefits}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {showApplicationModal && (
        <JobApplicationModal
          job={{
            id: job.id,
            title: job.title,
            company: job.company_name,
            location: job.location,
            description: job.description
          }}
          onClose={() => setShowApplicationModal(false)}
        />
      )}
    </Layout>
  );
}