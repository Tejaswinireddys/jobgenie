import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { useRequireAuth } from '@/hooks/useAuth';
import api from '@/lib/api';
import {
  PlusIcon,
  DocumentTextIcon,
  UsersIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

interface AdminStats {
  total_jobs: string;
  active_jobs: string;
  default_jobs: string;
  featured_jobs: string;
  adzuna_jobs: string;
  reed_jobs: string;
  scraped_jobs: string;
}

interface UploadedJob {
  id: string;
  job_url: string;
  status: 'pending' | 'scraped' | 'failed';
  uploaded_by: {
    id: string;
    name: string;
  };
  job: {
    id: string;
    title: string;
    company: string;
    location: string;
    is_active: boolean;
  } | null;
  error: string | null;
  created_at: string;
  scraped_at: string | null;
}

export default function AdminDashboard() {
  const { user } = useRequireAuth();
  const queryClient = useQueryClient();
  const [newJobUrl, setNewJobUrl] = useState('');
  const [bulkJobUrls, setBulkJobUrls] = useState('');
  const [showBulkUpload, setShowBulkUpload] = useState(false);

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
        url: '/admin/stats'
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
        url: '/admin/jobs/uploaded?limit=100' // Increased from 20 to 100
      });
      return response.data;
    },
    enabled: !!user && user.role === 'admin'
  });

  // Upload single job URL
  const uploadSingleJob = useMutation({
    mutationFn: async (jobUrl: string) => {
      return api.request({
        method: 'POST',
        url: '/admin/jobs/bulk-urls',
        data: { urls: [jobUrl], processImmediately: true }
      });
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
      queryClient.invalidateQueries({ queryKey: ['admin-uploaded-jobs'] });
      setNewJobUrl('');
      
      // Show success message even if no jobs found
      const jobsFound = result.data?.totalJobsFound || 0;
      if (jobsFound > 0) {
        alert(`Successfully uploaded and found ${jobsFound} jobs!`);
      } else {
        alert('URL uploaded successfully, but no jobs were found on this page.');
      }
    },
    onError: (error: any) => {
      alert(`Error: ${error.message || 'Upload failed'}`);
    }
  });

  // Upload multiple job URLs
  const uploadBulkJobs = useMutation({
    mutationFn: async (jobUrls: string[]) => {
      return api.request({
        method: 'POST',
        url: '/admin/jobs/bulk-urls',
        data: { urls: jobUrls, processImmediately: true }
      });
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
      queryClient.invalidateQueries({ queryKey: ['admin-uploaded-jobs'] });
      setBulkJobUrls('');
      setShowBulkUpload(false);
      
      // Show success message even if no jobs found
      const jobsFound = result.data?.totalJobsFound || 0;
      const urlsProcessed = result.data?.urlsProcessed || 0;
      if (jobsFound > 0) {
        alert(`Successfully processed ${urlsProcessed} URLs and found ${jobsFound} jobs!`);
      } else {
        alert(`Successfully processed ${urlsProcessed} URLs, but no jobs were found on these pages.`);
      }
    },
    onError: (error: any) => {
      alert(`Error: ${error.message || 'Bulk upload failed'}`);
    }
  });

  // Scrape pending URLs
  const scrapePending = useMutation({
    mutationFn: async () => {
      return api.request({
        method: 'POST',
        url: '/admin/jobs/scrape-pending'
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
      queryClient.invalidateQueries({ queryKey: ['admin-uploaded-jobs'] });
    }
  });

  const handleSingleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJobUrl.trim()) return;

    await uploadSingleJob.mutateAsync(newJobUrl.trim());
  };

  const handleBulkUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkJobUrls.trim()) return;

    const urls = bulkJobUrls
      .split('\n')
      .map(url => url.trim())
      .filter(url => url.length > 0);

    if (urls.length === 0) return;

    await uploadBulkJobs.mutateAsync(urls);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scraped': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scraped': return CheckCircleIcon;
      case 'failed': return ExclamationTriangleIcon;
      case 'pending': return ClockIcon;
      default: return ClockIcon;
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <Layout title="Access Denied" description="Admin access required">
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-red-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Access Denied</h3>
            <p className="mt-1 text-sm text-gray-500">Admin access required to view this page.</p>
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
                    <p className="text-2xl font-bold">{stats.active_jobs}</p>
                    <p className="text-blue-100 text-xs">
                      {stats.default_jobs} default jobs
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
                    <p className="text-2xl font-bold">{stats.scraped_jobs}</p>
                    <p className="text-green-100 text-xs">
                      {stats.adzuna_jobs} from Adzuna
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
                    <p className="text-2xl font-bold">{stats.total_jobs}</p>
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
                    <p className="text-2xl font-bold">{stats.featured_jobs}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Job URL Upload Section */}
            <div className="lg:col-span-1">
              <div className="card p-6">
                <h3 className="heading-4 text-gray-900 mb-4">Upload Job URLs</h3>
                
                {/* Single URL Upload */}
                <form onSubmit={handleSingleUpload} className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job URL
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="url"
                      value={newJobUrl}
                      onChange={(e) => setNewJobUrl(e.target.value)}
                      placeholder="https://company.com/jobs/..."
                      className="input-field flex-1"
                      required
                    />
                    <button
                      type="submit"
                      disabled={uploadSingleJob.isPending}
                      className="btn-primary px-4 py-2 flex items-center space-x-2"
                    >
                      <PlusIcon className="w-4 h-4" />
                      <span>{uploadSingleJob.isPending ? 'Adding...' : 'Add'}</span>
                    </button>
                  </div>
                </form>

                {/* Bulk Upload Toggle */}
                <button
                  onClick={() => setShowBulkUpload(!showBulkUpload)}
                  className="btn-outline w-full mb-4"
                >
                  {showBulkUpload ? 'Hide' : 'Show'} Bulk Upload
                </button>

                {/* Bulk Upload */}
                {showBulkUpload && (
                  <form onSubmit={handleBulkUpload} className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Multiple URLs (one per line)
                    </label>
                    <textarea
                      value={bulkJobUrls}
                      onChange={(e) => setBulkJobUrls(e.target.value)}
                      placeholder="https://company1.com/job1&#10;https://company2.com/job2&#10;https://company3.com/job3"
                      className="input-field"
                      rows={6}
                    />
                    <button
                      type="submit"
                      disabled={uploadBulkJobs.isPending}
                      className="btn-primary w-full mt-2"
                    >
                      {uploadBulkJobs.isPending ? 'Processing...' : 'Upload All URLs'}
                    </button>
                  </form>
                )}

                {/* Scrape Pending Button */}
                {stats && parseInt(stats.scraped_jobs) > 0 && (
                  <button
                    onClick={() => scrapePending.mutate()}
                    disabled={scrapePending.isPending}
                    className="btn-secondary w-full"
                  >
                    {scrapePending.isPending 
                      ? 'Scraping...' 
                      : `Scrape ${stats.scraped_jobs} Jobs`
                    }
                  </button>
                )}
              </div>
            </div>

            {/* Uploaded Jobs List */}
            <div className="lg:col-span-2">
              <div className="card p-6">
                <h3 className="heading-4 text-gray-900 mb-4">Recent URL Uploads</h3>
                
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
                          className="border border-gray-200 rounded-lg p-4"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-2 mb-1">
                                <StatusIcon className="w-4 h-4 text-gray-500 flex-shrink-0" />
                                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(upload.status)}`}>
                                  {upload.status}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {new Date(upload.created_at).toLocaleDateString()}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 truncate" title={upload.job_url}>
                                {upload.job_url}
                              </p>
                            </div>
                          </div>
                          
                          {upload.job && (
                            <div className="mt-2 p-2 bg-green-50 rounded">
                              <p className="text-sm font-medium text-green-900">
                                {upload.job.title}
                              </p>
                              <p className="text-sm text-green-700">
                                {upload.job.company} • {upload.job.location}
                              </p>
                            </div>
                          )}
                          
                          {upload.error && (
                            <div className="mt-2 p-2 bg-red-50 rounded">
                              <p className="text-sm text-red-800">{upload.error}</p>
                            </div>
                          )}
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
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}