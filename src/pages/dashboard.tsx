import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import Layout from '@/components/layout/Layout';
import JobApplicationModal from '@/components/jobs/JobApplicationModal';
import ResumeUpload from '@/components/resume/ResumeUpload';
import api from '@/lib/api';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  MapPinIcon,
  BuildingOfficeIcon,
  ClockIcon,
  CurrencyDollarIcon,
  BriefcaseIcon,
  StarIcon,
  EyeIcon,
  ArrowRightIcon,
  PlusIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  SparklesIcon,
  DocumentTextIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  employment_type: string;
  experience_level: string;
  salary_min?: number;
  salary_max?: number;
  salary_currency: string;
  remote_type: string;
  posted_at: string;
  url: string;
  is_default: boolean;
  is_featured: boolean;
}

interface Application {
  id: string;
  job_id: string;
  status: string;
  applied_at: string;
  job_title: string;
  job_company: string;
}

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    job_type: '',
    experience_level: '',
    is_remote: '',
    location: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showResumeUpload, setShowResumeUpload] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMoreJobs, setHasMoreJobs] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async (page = 1, append = false) => {
    try {
      if (page === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      
      // Fetch default jobs and user applications in parallel using API client
      const [jobsData, applicationsData] = await Promise.all([
        api.getRecentJobs(250), // Increased limit to show all available default jobs
        page === 1 ? api.getApplications() : Promise.resolve({ success: true, applications: [] })
      ]);

      if (jobsData.success) {
        // Handle the nested data structure from the API
        const jobsList = jobsData.data?.data || jobsData.data || [];
        const newJobs = Array.isArray(jobsList) ? jobsList : [];
        
        if (append) {
          setJobs(prev => [...prev, ...newJobs]);
        } else {
          setJobs(newJobs);
        }
        
        // Check if we have more jobs to load
        setHasMoreJobs(newJobs.length === 250);
        setCurrentPage(page);
      }

      if (applicationsData.success && page === 1) {
        setApplications(applicationsData.applications || []);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const handleLoadMore = async () => {
    if (hasMoreJobs && !loadingMore) {
      await fetchDashboardData(currentPage + 1, true);
    }
  };

  const handleSearch = async () => {
    try {
      setIsSearching(true);
      
      // Build search parameters
      const searchParams: any = {
        limit: 250 // Increased to match default jobs fetch limit
      };
      
      if (searchTerm.trim()) {
        searchParams.query = searchTerm.trim();
      }
      
      if (locationFilter.trim()) {
        searchParams.location = locationFilter.trim();
      }
      
      // Add filters
      Object.entries(selectedFilters).forEach(([key, value]) => {
        if (value && value !== '') {
          searchParams[key] = value;
        }
      });
      
      // Make API call to search jobs
      const searchData = await api.searchJobs(searchParams);
      
      if (searchData.success) {
        // Handle the nested data structure from the search API
        const jobsList = searchData.data?.data?.data || searchData.data?.data || searchData.data || [];
        setJobs(Array.isArray(jobsList) ? jobsList : []);
      } else {
        console.error('Search failed:', searchData.error);
      }
    } catch (error) {
      console.error('Error searching jobs:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setLocationFilter('');
    setSelectedFilters({
      job_type: '',
      experience_level: '',
      is_remote: '',
      location: ''
    });
    fetchDashboardData(); // Reset to default jobs
  };

  const handleApply = (job: Job) => {
    setSelectedJob(job);
    setShowApplicationModal(true);
  };

  const handleApplicationSubmitted = (application: any) => {
    // Refresh applications list
    fetchDashboardData();
    setShowApplicationModal(false);
    setSelectedJob(null);
  };

  const handleCloseApplicationModal = () => {
    setShowApplicationModal(false);
    setSelectedJob(null);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted':
        return <ClockIcon className="w-4 h-4 text-blue-500" />;
      case 'under_review':
        return <EyeIcon className="w-4 h-4 text-yellow-500" />;
      case 'interview':
        return <StarIcon className="w-4 h-4 text-purple-500" />;
      case 'accepted':
        return <CheckCircleIcon className="w-4 h-4 text-green-500" />;
      case 'rejected':
        return <XCircleIcon className="w-4 h-4 text-red-500" />;
      default:
        return <ExclamationTriangleIcon className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-blue-100 text-blue-800';
      case 'under_review':
        return 'bg-yellow-100 text-yellow-800';
      case 'interview':
        return 'bg-purple-100 text-purple-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Since we're now using API search, we don't need local filtering
  // The jobs array will already contain the filtered results from the API
  const filteredJobs = Array.isArray(jobs) ? jobs : [];

  const hasApplied = (jobId: string) => {
    return applications.some(app => app.job_id === jobId);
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

  if (loading) {
    return (
      <Layout title="Dashboard - JobGenie">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your dashboard...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Dashboard - JobGenie">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-white">
                  Welcome back, {user?.firstName || 'User'}! 👋
                </h1>
                <p className="text-blue-100 mt-2 text-lg">
                  Here are your job opportunities and application status
                </p>
              </div>
              <div className="flex items-center space-x-6">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-white">{applications.length}</div>
                  <div className="text-sm text-blue-100">Applications</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-white">
                    {applications.filter(app => app.status === 'interview').length}
                  </div>
                  <div className="text-sm text-blue-100">Interviews</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-white">{jobs.length}</div>
                  <div className="text-sm text-blue-100">Available Jobs</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Search and Filters */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
                <div className="flex flex-col lg:flex-row gap-4">
                  {/* Search Input */}
                  <div className="flex-1">
                    <div className="relative">
                      <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search jobs by title, company, or keywords..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm"
                      />
                    </div>
                  </div>
                  
                  {/* Location Input */}
                  <div className="flex-1">
                    <div className="relative">
                      <MapPinIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="City, State or Remote"
                        value={locationFilter}
                        onChange={(e) => setLocationFilter(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm"
                      />
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={handleSearch}
                      disabled={isSearching}
                      className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <MagnifyingGlassIcon className="w-5 h-5" />
                      <span>{isSearching ? 'Searching...' : 'Search'}</span>
                    </button>
                    
                    <button
                      onClick={() => setShowFilters(!showFilters)}
                      className="flex items-center space-x-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200"
                    >
                      <FunnelIcon className="w-5 h-5" />
                      <span>Filters</span>
                    </button>
                    
                    <button
                      onClick={handleClearSearch}
                      className="flex items-center space-x-2 px-4 py-3 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-all duration-200"
                    >
                      <XMarkIcon className="w-5 h-5" />
                      <span>Clear</span>
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {showFilters && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-gray-200"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <select
                          value={selectedFilters.job_type}
                          onChange={(e) => setSelectedFilters(prev => ({ ...prev, job_type: e.target.value }))}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Job Type</option>
                          <option value="full-time">Full-time</option>
                          <option value="part-time">Part-time</option>
                          <option value="contract">Contract</option>
                          <option value="internship">Internship</option>
                        </select>

                        <select
                          value={selectedFilters.experience_level}
                          onChange={(e) => setSelectedFilters(prev => ({ ...prev, experience_level: e.target.value }))}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Experience Level</option>
                          <option value="entry">Entry Level</option>
                          <option value="mid">Mid Level</option>
                          <option value="senior">Senior Level</option>
                          <option value="executive">Executive</option>
                        </select>

                        <select
                          value={selectedFilters.is_remote}
                          onChange={(e) => setSelectedFilters(prev => ({ ...prev, is_remote: e.target.value }))}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Remote Work</option>
                          <option value="true">Remote</option>
                          <option value="false">On-site</option>
                        </select>

                        <input
                          type="text"
                          placeholder="Industry"
                          value={selectedFilters.location}
                          onChange={(e) => setSelectedFilters(prev => ({ ...prev, location: e.target.value }))}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Jobs List */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Available Jobs ({filteredJobs.length})
                </h2>
                
                {filteredJobs.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12 text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <BriefcaseIcon className="w-10 h-10 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">No jobs found</h3>
                    <p className="text-gray-600 mb-6">
                      Try adjusting your search terms or filters to find more opportunities.
                    </p>
                    <button
                      onClick={() => setSearchTerm('')}
                      className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {filteredJobs.map((job) => (
                      <motion.div
                        key={job.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                      >
                        <div className="p-8">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-4">
                                <button
                                  onClick={() => router.push(`/job/${job.id}`)}
                                  className="text-left"
                                >
                                  <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
                                    {job.title}
                                  </h3>
                                </button>
                                {job.is_featured && (
                                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                    Featured
                                  </div>
                                )}
                              </div>
                              
                              <div className="flex flex-wrap items-center gap-4 text-sm mb-4">
                                <div className="flex items-center space-x-2 bg-blue-50 px-3 py-1 rounded-full">
                                  <BuildingOfficeIcon className="w-4 h-4 text-blue-600" />
                                  <span className="text-blue-700 font-medium">{job.company_name}</span>
                                </div>
                                <div className="flex items-center space-x-2 bg-green-50 px-3 py-1 rounded-full">
                                  <MapPinIcon className="w-4 h-4 text-green-600" />
                                  <span className="text-green-700 font-medium">{job.location}</span>
                                </div>
                                <div className="flex items-center space-x-2 bg-purple-50 px-3 py-1 rounded-full">
                                  <ClockIcon className="w-4 h-4 text-purple-600" />
                                  <span className="text-purple-700 font-medium">{job.job_type}</span>
                                </div>
                                {job.is_remote && (
                                  <div className="flex items-center space-x-2 bg-orange-50 px-3 py-1 rounded-full">
                                    <span className="text-orange-700 font-medium">🌍 Remote</span>
                                  </div>
                                )}
                              </div>

                              {job.min_salary && job.max_salary && (
                                <div className="flex items-center space-x-2 bg-green-50 px-3 py-1 rounded-full mb-4 w-fit">
                                  <CurrencyDollarIcon className="w-4 h-4 text-green-600" />
                                  <span className="text-green-700 font-semibold">
                                    {job.salary_currency} {job.min_salary.toLocaleString()} - {job.max_salary.toLocaleString()}
                                  </span>
                                </div>
                              )}

                              {job.description && job.description.trim() && job.description.length > 20 && !job.description.includes('Please visit the original URL') ? (
                                <p className="text-gray-700 text-sm line-clamp-3 leading-relaxed">
                                  {job.description}
                                </p>
                              ) : (
                                <div className="bg-gray-50 rounded-lg p-3 border-l-4 border-blue-500">
                                  <p className="text-gray-600 text-sm leading-relaxed">
                                    <span className="font-medium text-gray-800">{job.title}</span> position at <span className="font-medium text-gray-800">{job.company_name}</span>
                                    {job.location && job.location !== 'Location Not Specified' && (
                                      <span> in {job.location}</span>
                                    )}
                                  </p>
                                  <p className="text-gray-500 text-xs mt-1 italic">
                                    Click "View Job" to see full details on the company's website.
                                  </p>
                                </div>
                              )}
                            </div>

                            <div className="ml-6 flex flex-col items-end space-y-3">
                              {hasApplied(job.id) ? (
                                <div className="flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full">
                                  <CheckCircleIcon className="w-5 h-5 text-green-600" />
                                  <span className="text-green-700 font-semibold">Applied</span>
                                </div>
                              ) : (
                                <div className="flex flex-col space-y-3">
                                  <button
                                    onClick={() => handleApply(job)}
                                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                  >
                                    <SparklesIcon className="w-5 h-5" />
                                    <span className="font-semibold">Apply with AI</span>
                                  </button>
                                  <button
                                    onClick={() => handleApply(job)}
                                    className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all duration-200 text-sm font-medium"
                                  >
                                    <DocumentTextIcon className="w-4 h-4" />
                                    <span>Manual Apply</span>
                                  </button>
                                </div>
                              )}
                              
                              {job.source_url ? (
                                isGeneralJobBoardUrl(job.source_url, job.company_name) ? (
                                  <div className="flex flex-col items-end space-y-1">
                                    <a
                                      href={job.source_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
                                    >
                                      Search on {job.company_name} Jobs
                                    </a>
                                    <span className="text-xs text-gray-500">
                                      Search for "{job.title}"
                                    </span>
                                  </div>
                                ) : (
                                  <a
                                    href={job.source_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
                                  >
                                    View Job
                                  </a>
                                )
                              ) : (
                                <button
                                  onClick={() => router.push(`/job/${job.id}`)}
                                  className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
                                >
                                  View Details
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                    
                    {/* Load More Button */}
                    {hasMoreJobs && (
                      <div className="flex justify-center pt-6">
                        <button
                          onClick={handleLoadMore}
                          disabled={loadingMore}
                          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {loadingMore ? (
                            <div className="flex items-center space-x-2">
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                              <span>Loading...</span>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-2">
                              <span>Load More Jobs</span>
                              <span className="text-sm opacity-75">({jobs.length} shown)</span>
                            </div>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Recent Applications */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Recent Applications
                </h3>
                
                {applications.length === 0 ? (
                  <div className="text-center py-4">
                    <BriefcaseIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">No applications yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {applications.slice(0, 5).map((application) => (
                      <div key={application.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0">
                          {getStatusIcon(application.status)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {application.job_title}
                          </p>
                          <p className="text-xs text-gray-600 truncate">
                            {application.job_company}
                          </p>
                        </div>
                        <div className="flex-shrink-0">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                            {application.status.replace('_', ' ')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Quick Actions
                </h3>
                
                <div className="space-y-3">
                  <button 
                    onClick={() => setShowResumeUpload(true)}
                    className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <PlusIcon className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-900">Upload Resume</span>
                  </button>
                  
                  <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                    <MagnifyingGlassIcon className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-gray-900">Advanced Search</span>
                  </button>
                  
                  <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                    <StarIcon className="w-5 h-5 text-yellow-600" />
                    <span className="text-sm font-medium text-gray-900">Saved Jobs</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {showApplicationModal && selectedJob && (
          <JobApplicationModal
            job={selectedJob}
            onClose={handleCloseApplicationModal}
            onApplicationSubmitted={handleApplicationSubmitted}
          />
        )}
      </AnimatePresence>

      {/* Resume Upload Modal */}
      <AnimatePresence>
        {showResumeUpload && (
          <ResumeUpload
            onClose={() => setShowResumeUpload(false)}
            onUploadSuccess={() => {
              setShowResumeUpload(false);
              // Optionally refresh data or show success message
            }}
          />
        )}
      </AnimatePresence>
    </Layout>
  );
}
