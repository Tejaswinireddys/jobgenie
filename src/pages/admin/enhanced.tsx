import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { useRequireAuth } from '@/hooks/useAuth';
import JobUrlUpload from '@/components/admin/JobUrlUpload';
import api from '@/lib/api';
import {
  DocumentTextIcon,
  UsersIcon,
  ChartBarIcon,
  GlobeAltIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  EyeIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

interface AdminStats {
  jobs: {
    total_active: number;
    admin_uploaded: number;
    external_scraped: number;
  };
  users: {
    total_active: number;
  };
  url_uploads: {
    pending: number;
    scraped: number;
    failed: number;
    total: number;
  };
  applications: {
    last_7_days: number;
  };
}

interface UploadedJob {
  id: string;
  url: string;
  company_name: string;
  status: 'pending' | 'scraped' | 'failed';
  uploaded_by: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  error_message?: string;
  created_at: string;
  updated_at: string;
  scraped_at?: string;
  jobs_found?: number;
}

export default function EnhancedAdminDashboard() {
  const { user } = useRequireAuth();
  const queryClient = useQueryClient();
  const [selectedTab, setSelectedTab] = useState<'upload' | 'jobs' | 'stats'>('upload');

  // Check if user is admin
  useEffect(() => {
    if (user && user.role !== 'admin') {
      window.location.href = '/jobs'; // Redirect non-admin users
    }
  }, [user]);

  // Fetch admin stats
  const { data: stats } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const response = await api.request<{ success: boolean; stats: AdminStats }>({
        method: 'GET',
        url: '/admin/dashboard/stats'
      });
      return response.stats;
    },
    enabled: !!user && user.role === 'admin'
  });

  // Fetch uploaded jobs
  const { data: uploadedJobs, isLoading: jobsLoading } = useQuery({
    queryKey: ['admin-uploaded-jobs'],
    queryFn: async () => {
      const response = await api.request<{ success: boolean; data: UploadedJob[] }>({
        method: 'GET',
        url: '/admin/jobs/uploaded?limit=50'
      });
      return response.data;
    },
    enabled: !!user && user.role === 'admin'
  });

  // Delete uploaded job URL
  const deleteJobUrl = useMutation({
    mutationFn: async (jobId: string) => {
      return api.request({
        method: 'DELETE',
        url: `/admin/jobs/uploaded/${jobId}`
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-uploaded-jobs'] });
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
    }
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scraped': return CheckCircleIcon;
      case 'failed': return ExclamationTriangleIcon;
      default: return ClockIcon;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scraped': return 'text-green-600 bg-green-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-yellow-600 bg-yellow-100';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!user || user.role !== 'admin') {
    return (
      <Layout
        title="Access Denied - JobGenie"
        description="Admin access required"
        showSidebar={true}
        requireAuth={true}
      >
        <div className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-red-500" />
            <h1 className="mt-4 text-2xl font-bold text-gray-900">Access Denied</h1>
            <p className="mt-2 text-gray-600">You need admin privileges to access this page.</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      title="Admin Dashboard - JobGenie"
      description="Manage jobs and system administration"
      showSidebar={true}
      requireAuth={true}
    >
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="heading-2 text-gray-900">Admin Dashboard</h1>
            <p className="mt-2 text-gray-600">
              Manage job URLs, monitor system stats, and oversee user applications
            </p>
          </div>

          {/* Stats Grid */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white"
              >
                <div className="flex items-center">
                  <DocumentTextIcon className="h-8 w-8" />
                  <div className="ml-4">
                    <p className="text-blue-100 text-sm">Total Active Jobs</p>
                    <p className="text-2xl font-bold">{stats.jobs.total_active}</p>
                    <p className="text-blue-100 text-xs">
                      {stats.jobs.admin_uploaded} admin uploaded
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card p-6 bg-gradient-to-r from-green-500 to-green-600 text-white"
              >
                <div className="flex items-center">
                  <GlobeAltIcon className="h-8 w-8" />
                  <div className="ml-4">
                    <p className="text-green-100 text-sm">URL Uploads</p>
                    <p className="text-2xl font-bold">{stats.url_uploads.total}</p>
                    <p className="text-green-100 text-xs">
                      {stats.url_uploads.scraped} scraped successfully
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card p-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white"
              >
                <div className="flex items-center">
                  <UsersIcon className="h-8 w-8" />
                  <div className="ml-4">
                    <p className="text-purple-100 text-sm">Active Users</p>
                    <p className="text-2xl font-bold">{stats.users.total_active}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="card p-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white"
              >
                <div className="flex items-center">
                  <ChartBarIcon className="h-8 w-8" />
                  <div className="ml-4">
                    <p className="text-orange-100 text-sm">Applications (7d)</p>
                    <p className="text-2xl font-bold">{stats.applications.last_7_days}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Tab Navigation */}
          <div className="mb-6">
            <nav className="flex space-x-8">
              {[
                { id: 'upload', name: 'Upload URLs', icon: GlobeAltIcon },
                { id: 'jobs', name: 'Uploaded Jobs', icon: DocumentTextIcon },
                { id: 'stats', name: 'Statistics', icon: ChartBarIcon }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id as any)}
                    className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      selectedTab === tab.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Tab Content */}
          <motion.div
            key={selectedTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {selectedTab === 'upload' && (
              <JobUrlUpload
                onSuccess={() => {
                  queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
                  queryClient.invalidateQueries({ queryKey: ['admin-uploaded-jobs'] });
                }}
              />
            )}

            {selectedTab === 'jobs' && (
              <div className="card p-6">
                <h3 className="heading-4 text-gray-900 mb-4">Uploaded Job URLs</h3>
                
                {jobsLoading ? (
                  <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    ))}
                  </div>
                ) : uploadedJobs && uploadedJobs.length > 0 ? (
                  <div className="space-y-4">
                    {uploadedJobs.map((upload) => {
                      const StatusIcon = getStatusIcon(upload.status);
                      return (
                        <motion.div
                          key={upload.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-2 mb-2">
                                <StatusIcon className="w-4 h-4 text-gray-500 flex-shrink-0" />
                                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(upload.status)}`}>
                                  {upload.status}
                                </span>
                                {upload.jobs_found && (
                                  <span className="text-xs text-blue-600 font-medium">
                                    {upload.jobs_found} jobs found
                                  </span>
                                )}
                                <span className="text-xs text-gray-500">
                                  {formatDate(upload.created_at)}
                                </span>
                              </div>
                              
                              <div className="mb-2">
                                <p className="text-sm font-medium text-gray-900 truncate" title={upload.url}>
                                  {upload.url}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {upload.company_name} • Uploaded by {upload.first_name} {upload.last_name}
                                </p>
                              </div>
                              
                              {upload.error_message && (
                                <div className="mt-2 p-2 bg-red-50 rounded">
                                  <p className="text-sm text-red-800">{upload.error_message}</p>
                                </div>
                              )}
                            </div>
                            
                            <div className="flex items-center space-x-2 ml-4">
                              <button
                                onClick={() => window.open(upload.url, '_blank')}
                                className="text-gray-400 hover:text-gray-600"
                                title="View URL"
                              >
                                <EyeIcon className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => deleteJobUrl.mutate(upload.id)}
                                className="text-gray-400 hover:text-red-600"
                                title="Delete"
                              >
                                <TrashIcon className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <p className="mt-2 text-sm text-gray-500">No job URLs uploaded yet</p>
                    <p className="text-sm text-gray-400">Upload your first job URL to get started</p>
                  </div>
                )}
              </div>
            )}

            {selectedTab === 'stats' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card p-6">
                  <h3 className="heading-4 text-gray-900 mb-4">Job Statistics</h3>
                  {stats && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total Active Jobs</span>
                        <span className="font-semibold">{stats.jobs.total_active}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Admin Uploaded</span>
                        <span className="font-semibold text-blue-600">{stats.jobs.admin_uploaded}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">External Scraped</span>
                        <span className="font-semibold text-green-600">{stats.jobs.external_scraped}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="card p-6">
                  <h3 className="heading-4 text-gray-900 mb-4">Upload Statistics</h3>
                  {stats && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total URLs</span>
                        <span className="font-semibold">{stats.url_uploads.total}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Successfully Scraped</span>
                        <span className="font-semibold text-green-600">{stats.url_uploads.scraped}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Pending</span>
                        <span className="font-semibold text-yellow-600">{stats.url_uploads.pending}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Failed</span>
                        <span className="font-semibold text-red-600">{stats.url_uploads.failed}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
