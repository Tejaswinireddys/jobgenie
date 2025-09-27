import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import Layout from '@/components/layout/Layout';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  BuildingOfficeIcon,
  MapPinIcon,
  ClockIcon,
  CurrencyDollarIcon,
  StarIcon,
  LinkIcon,
  PlayIcon,
  CogIcon,
} from '@heroicons/react/24/outline';

interface Job {
  id: string;
  title: string;
  company_name: string;
  location: string;
  description: string;
  job_type: string;
  experience_level: string;
  min_salary?: number;
  max_salary?: number;
  salary_currency: string;
  is_remote: boolean;
  posted_date: string;
  source_url: string;
  is_default: boolean;
  is_active: boolean;
  is_featured: boolean;
  source: string;
  created_at: string;
}

interface ImportResult {
  url: string;
  jobId?: string;
  title?: string;
  company?: string;
  status: 'success' | 'failed';
  error?: string;
}

interface ScrapeResult {
  success: boolean;
  url: string;
  companyName: string;
  jobBoardType: string;
  jobs: any[];
  totalJobs: number;
  duration: number;
  errors: any[];
}

export default function AdminPanel() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [importing, setImporting] = useState(false);
  const [scraping, setScraping] = useState(false);
  const [importResults, setImportResults] = useState<ImportResult[]>([]);
  const [scrapeResults, setScrapeResults] = useState<ScrapeResult | null>(null);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showScraperModal, setShowScraperModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'manual' | 'scraper'>('manual');
  const [jobUrls, setJobUrls] = useState('');
  const [scraperUrl, setScraperUrl] = useState('');
  const [scraperSettings, setScraperSettings] = useState({
    companyName: '',
    maxJobs: 50,
    includeDescription: true,
    waitTime: 5000
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    status: 'all',
    source: 'all',
    is_default: 'all'
  });

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchJobs();
    }
  }, [user]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await api.getAdminJobs();
      if (response.success) {
        setJobs(response.data.jobs || []);
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleImportJobs = async () => {
    if (!jobUrls.trim()) return;

    try {
      setImporting(true);
      const urls = jobUrls.split('\n').filter(url => url.trim());
      
      // Use the API client for consistent authentication
      const response = await api.request({
        method: 'POST',
        url: '/admin/jobs/bulk-urls',
        data: { urls, processImmediately: true }
      });

      if (response.success) {
        setImportResults(response.data?.results || []);
        const successCount = response.data?.results?.filter(r => r.success).length || 0;
        toast.success(`Successfully processed ${successCount} URLs. Jobs are being scraped in the background.`);
        await fetchJobs();
        setJobUrls('');
        setShowImportModal(false);
      } else {
        toast.error(response.message || 'Failed to upload job URLs');
      }
    } catch (error) {
      console.error('Error uploading job URLs:', error);
      toast.error('An error occurred while uploading job URLs');
    } finally {
      setImporting(false);
    }
  };

  const handleTestScraper = async () => {
    if (!scraperUrl.trim()) {
      toast.error('Please enter a job board URL');
      return;
    }

    try {
      setScraping(true);
      toast.loading('Testing job board scraper...', { id: 'test-scraper' });
      
      const response = await api.testUniversalScraper({
        url: scraperUrl
      });

      if (response.success && response.data.isWorking) {
        toast.success(
          `✅ Scraper working! Found ${response.data.jobsFound} jobs (${response.data.jobBoardType}) in ${Math.round(response.data.duration / 1000)}s`,
          { id: 'test-scraper', duration: 4000 }
        );
      } else {
        toast.error('Scraper test failed', { id: 'test-scraper' });
      }
    } catch (error) {
      console.error('Error testing scraper:', error);
      toast.error('Failed to test scraper', { id: 'test-scraper' });
    } finally {
      setScraping(false);
    }
  };

  const handleScrapeJobs = async () => {
    if (!scraperUrl.trim()) {
      toast.error('Please enter a job board URL');
      return;
    }

    try {
      setScraping(true);
      toast.loading('Scraping jobs... This may take a minute', { id: 'scrape-jobs' });
      
      const response = await api.fetchUniversalJobs({
        url: scraperUrl,
        companyName: scraperSettings.companyName || undefined,
        maxJobs: scraperSettings.maxJobs,
        includeDescription: scraperSettings.includeDescription,
        waitTime: scraperSettings.waitTime
      });

      if (response.success && response.data.success) {
        setScrapeResults(response.data);
        toast.success(
          `🎉 Scraped ${response.data.totalJobs} jobs from ${response.data.companyName} (${response.data.jobBoardType})`,
          { id: 'scrape-jobs', duration: 4000 }
        );
        await fetchJobs();
        setShowScraperModal(false);
      } else {
        toast.error('Failed to scrape jobs', { id: 'scrape-jobs' });
      }
    } catch (error) {
      console.error('Error scraping jobs:', error);
      toast.error('An error occurred while scraping jobs', { id: 'scrape-jobs' });
    } finally {
      setScraping(false);
    }
  };

  const handleToggleDefault = async (jobId: string, currentStatus: boolean) => {
    try {
      const response = await api.toggleJobDefault(jobId);
      if (response.success) {
        toast.success(`Job ${!currentStatus ? 'added to' : 'removed from'} defaults`);
        await fetchJobs();
      } else {
        toast.error('Failed to update job status');
      }
    } catch (error) {
      console.error('Error toggling job status:', error);
      toast.error('An error occurred while updating job status');
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    if (!confirm('Are you sure you want to delete this job?')) return;

    try {
      const response = await api.deleteAdminJob(jobId);
      if (response.success) {
        toast.success('Job deleted successfully');
        await fetchJobs();
      } else {
        toast.error('Failed to delete job');
      }
    } catch (error) {
      console.error('Error deleting job:', error);
      toast.error('An error occurred while deleting job');
    }
  };

  const handleRefreshJob = async (jobId: string) => {
    try {
      const response = await api.refreshAdminJob(jobId);
      if (response.success) {
        toast.success('Job refreshed successfully');
        await fetchJobs();
      } else {
        toast.error('Failed to refresh job');
      }
    } catch (error) {
      console.error('Error refreshing job:', error);
      toast.error('An error occurred while refreshing job');
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = 
      (job.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (job.company_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (job.location || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilters = Object.entries(selectedFilters).every(([key, value]) => {
      if (value === 'all') return true;
      if (key === 'status') return value === 'active' ? job.is_active : !job.is_active;
      if (key === 'is_default') return value === 'default' ? job.is_default : !job.is_default;
      return job[key as keyof Job] === value;
    });

    return matchesSearch && matchesFilters;
  });

  if (user?.role !== 'admin') {
    return (
      <Layout title="Admin Panel - JobGenie">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <ExclamationTriangleIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
            <p className="text-gray-600">You don't have permission to access the admin panel.</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (loading) {
    return (
      <Layout title="Admin Panel - JobGenie">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading admin panel...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Admin Panel - JobGenie">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
                <p className="text-gray-600 mt-1">Manage jobs, scrape job boards, and system settings</p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowScraperModal(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <CogIcon className="w-5 h-5" />
                  <span>Universal Scraper</span>
                </button>
                <button
                  onClick={() => setShowImportModal(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <PlusIcon className="w-5 h-5" />
                  <span>Bulk Upload</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center">
                <BuildingOfficeIcon className="w-8 h-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Jobs</p>
                  <p className="text-2xl font-bold text-gray-900">{jobs.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center">
                <CheckCircleIcon className="w-8 h-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Jobs</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {jobs.filter(job => job.is_active).length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center">
                <StarIcon className="w-8 h-8 text-yellow-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Default Jobs</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {jobs.filter(job => job.is_default).length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center">
                <CogIcon className="w-8 h-8 text-purple-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Scraped Jobs</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {jobs.filter(job => job.source.includes('scraper')).length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex-1 min-w-0">
                <div className="relative">
                  <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search jobs by title, company, or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <select
                  value={selectedFilters.status}
                  onChange={(e) => setSelectedFilters(prev => ({ ...prev, status: e.target.value }))}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                <select
                  value={selectedFilters.source}
                  onChange={(e) => setSelectedFilters(prev => ({ ...prev, source: e.target.value }))}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Sources</option>
                  <option value="manual">Manual</option>
                  <option value="adzuna">Adzuna</option>
                  <option value="ashby_scraper">Ashby Scraper</option>
                  <option value="universal_scraper_custom">Universal Scraper</option>
                </select>
              </div>
            </div>
          </div>

          {/* Jobs Table */}
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Job Details
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Company & Location
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Source
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredJobs.map((job) => (
                    <tr key={job.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{job.title}</div>
                          <div className="text-sm text-gray-500">{job.job_type}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{job.company_name}</div>
                          <div className="text-sm text-gray-500 flex items-center">
                            <MapPinIcon className="w-4 h-4 mr-1" />
                            {job.location}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          job.source.includes('scraper') 
                            ? 'bg-purple-100 text-purple-800'
                            : job.source === 'adzuna'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {job.source.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-col space-y-1">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            job.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {job.is_active ? 'Active' : 'Inactive'}
                          </span>
                          {job.is_default && (
                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                              Default
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleToggleDefault(job.id, job.is_default)}
                            className={`p-1 rounded-lg ${
                              job.is_default 
                                ? 'text-yellow-600 hover:bg-yellow-50' 
                                : 'text-gray-400 hover:bg-gray-50'
                            }`}
                            title={job.is_default ? 'Remove from defaults' : 'Add to defaults'}
                          >
                            <StarIcon className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleRefreshJob(job.id)}
                            className="p-1 text-blue-600 hover:bg-blue-50 rounded-lg"
                            title="Refresh job"
                          >
                            <ArrowPathIcon className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteJob(job.id)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded-lg"
                            title="Delete job"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredJobs.length === 0 && (
              <div className="text-center py-12">
                <BuildingOfficeIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No jobs found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>

        {/* Universal Scraper Modal */}
        <AnimatePresence>
          {showScraperModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                      <CogIcon className="w-6 h-6 mr-2 text-green-600" />
                      Universal Job Scraper
                    </h2>
                    <button
                      onClick={() => setShowScraperModal(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <XCircleIcon className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Job Board URL
                      </label>
                      <div className="relative">
                        <LinkIcon className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                        <input
                          type="url"
                          value={scraperUrl}
                          onChange={(e) => setScraperUrl(e.target.value)}
                          placeholder="https://datacrunch.io/jobs"
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        Works with any job board: Ashby, Lever, Greenhouse, custom sites, etc.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Company Name (Optional)
                        </label>
                        <input
                          type="text"
                          value={scraperSettings.companyName}
                          onChange={(e) => setScraperSettings(prev => ({ ...prev, companyName: e.target.value }))}
                          placeholder="Auto-detected from URL"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Max Jobs
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="200"
                          value={scraperSettings.maxJobs}
                          onChange={(e) => setScraperSettings(prev => ({ ...prev, maxJobs: parseInt(e.target.value) }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Wait Time (ms)
                        </label>
                        <input
                          type="number"
                          min="1000"
                          max="10000"
                          step="1000"
                          value={scraperSettings.waitTime}
                          onChange={(e) => setScraperSettings(prev => ({ ...prev, waitTime: parseInt(e.target.value) }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div className="flex items-center justify-center">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={scraperSettings.includeDescription}
                            onChange={(e) => setScraperSettings(prev => ({ ...prev, includeDescription: e.target.checked }))}
                            className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-700">Include full descriptions</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-8">
                    <button
                      onClick={handleTestScraper}
                      disabled={scraping || !scraperUrl.trim()}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <PlayIcon className="w-4 h-4" />
                      <span>Test Scraper</span>
                    </button>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => setShowScraperModal(false)}
                        className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleScrapeJobs}
                        disabled={scraping || !scraperUrl.trim()}
                        className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {scraping && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>}
                        <span>Scrape Jobs</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Import Jobs Modal */}
        <AnimatePresence>
          {showImportModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Bulk Job URL Upload</h2>
                    <button
                      onClick={() => setShowImportModal(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <XCircleIcon className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Job Board URLs (one per line)
                      </label>
                      <textarea
                        value={jobUrls}
                        onChange={(e) => setJobUrls(e.target.value)}
                        placeholder="https://automattic.com/jobs/&#10;https://example.com/careers/&#10;https://greenhouse.company.com/jobs/"
                        rows={10}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <p className="text-sm text-gray-500 mt-2">
                        Enter job board URLs that contain multiple job listings. The system will scrape all jobs from each URL automatically.
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 mt-6">
                    <button
                      onClick={() => setShowImportModal(false)}
                      className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleImportJobs}
                      disabled={importing || !jobUrls.trim()}
                      className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {importing && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>}
                      <span>Upload URLs</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}