import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import Layout from '@/components/layout/Layout';
import { useRequireAuth } from '@/hooks/useAuth';
import api from '@/lib/api';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

// Inline icon components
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

const CheckCircleIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const XCircleIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const EyeIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'submitted':
      return <CheckCircleIcon className="w-5 h-5 text-blue-500" />;
    case 'under_review':
      return <ClockIcon className="w-5 h-5 text-yellow-500" />;
    case 'interview_scheduled':
      return <ClockIcon className="w-5 h-5 text-purple-500" />;
    case 'interviewed':
      return <CheckCircleIcon className="w-5 h-5 text-indigo-500" />;
    case 'offer_received':
      return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
    case 'accepted':
      return <CheckCircleIcon className="w-5 h-5 text-green-600" />;
    case 'rejected':
      return <XCircleIcon className="w-5 h-5 text-red-500" />;
    default:
      return <ClockIcon className="w-5 h-5 text-gray-500" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'submitted':
      return 'bg-blue-100 text-blue-800';
    case 'under_review':
      return 'bg-yellow-100 text-yellow-800';
    case 'interview_scheduled':
      return 'bg-purple-100 text-purple-800';
    case 'interviewed':
      return 'bg-indigo-100 text-indigo-800';
    case 'offer_received':
      return 'bg-green-100 text-green-800';
    case 'accepted':
      return 'bg-green-100 text-green-800';
    case 'rejected':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const formatStatus = (status: string) => {
  return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
};

export default function ApplicationsPage() {
  const { user } = useRequireAuth();
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Fetch applications
  const { data: applicationsData, isLoading, refetch } = useQuery({
    queryKey: ['applications', statusFilter],
    queryFn: () => api.getApplications({ 
      status: statusFilter === 'all' ? undefined : statusFilter,
      limit: 50,
      sortBy: 'created_at',
      sortOrder: 'desc'
    }),
    enabled: !!user,
  });

  const applications = applicationsData?.data || [];

  const statusCounts = {
    all: applications.length,
    submitted: applications.filter((app: any) => app.status === 'submitted').length,
    under_review: applications.filter((app: any) => app.status === 'under_review').length,
    interview_scheduled: applications.filter((app: any) => app.status === 'interview_scheduled').length,
    interviewed: applications.filter((app: any) => app.status === 'interviewed').length,
    offer_received: applications.filter((app: any) => app.status === 'offer_received').length,
    accepted: applications.filter((app: any) => app.status === 'accepted').length,
    rejected: applications.filter((app: any) => app.status === 'rejected').length,
  };

  const statusFilters = [
    { key: 'all', label: 'All Applications', count: statusCounts.all },
    { key: 'submitted', label: 'Submitted', count: statusCounts.submitted },
    { key: 'under_review', label: 'Under Review', count: statusCounts.under_review },
    { key: 'interview_scheduled', label: 'Interview Scheduled', count: statusCounts.interview_scheduled },
    { key: 'interviewed', label: 'Interviewed', count: statusCounts.interviewed },
    { key: 'offer_received', label: 'Offer Received', count: statusCounts.offer_received },
    { key: 'accepted', label: 'Accepted', count: statusCounts.accepted },
    { key: 'rejected', label: 'Rejected', count: statusCounts.rejected },
  ];

  return (
    <Layout
      title="Applications - JobGenie"
      description="Track your job applications and their progress"
      showSidebar={true}
      requireAuth={true}
    >
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <motion.h1 
              className="heading-2 text-gray-900 mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Applications
            </motion.h1>
            <motion.p 
              className="text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Track and manage your job applications
            </motion.p>
          </div>

          {/* Status Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card p-6 mb-8"
          >
            <div className="flex flex-wrap gap-2">
              {statusFilters.map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setStatusFilter(filter.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    statusFilter === filter.key
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                  {filter.count > 0 && (
                    <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                      statusFilter === filter.key
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {filter.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Applications List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card p-6"
          >
            {isLoading ? (
              <div className="flex justify-center py-12">
                <LoadingSpinner size="lg" text="Loading applications..." />
              </div>
            ) : applications.length > 0 ? (
              <div className="space-y-4">
                {applications.map((application: any, index: number) => (
                  <motion.div
                    key={application.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          {getStatusIcon(application.status)}
                          <h3 className="text-lg font-semibold text-gray-900">
                            {application.job?.title || 'Software Engineer'}
                          </h3>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                            {formatStatus(application.status)}
                          </span>
                        </div>
                        
                        <p className="text-gray-600 mb-2">
                          {application.job?.company_name || 'Tech Company'} • {application.job?.location || 'San Francisco, CA'}
                        </p>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>Applied: {new Date(application.created_at).toLocaleDateString()}</span>
                          {application.submitted_at && (
                            <span>Submitted: {new Date(application.submitted_at).toLocaleDateString()}</span>
                          )}
                          {application.interview_scheduled_at && (
                            <span>Interview: {new Date(application.interview_scheduled_at).toLocaleDateString()}</span>
                          )}
                        </div>
                        
                        {application.notes && (
                          <p className="mt-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                            {application.notes}
                          </p>
                        )}
                      </div>
                      
                      <div className="ml-6 flex space-x-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <EyeIcon className="w-5 h-5" />
                        </button>
                        <button className="btn-outline text-sm px-3 py-1">
                          Update
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <BriefcaseIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No applications yet</h3>
                <p className="text-gray-500 mb-6">
                  Start applying to jobs to track your progress here
                </p>
                <button
                  onClick={() => window.location.href = '/jobs'}
                  className="btn-primary"
                >
                  Browse Jobs
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}