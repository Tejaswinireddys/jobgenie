import React, { useState, useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import { motion } from 'framer-motion';
import { apiClient } from '@/lib/api';
import {
  MagnifyingGlassIcon,
  MapPinIcon,
  BriefcaseIcon,
  BuildingOfficeIcon,
  ClockIcon,
  CurrencyDollarIcon,
  StarIcon,
  HeartIcon,
  CheckIcon,
  SparklesIcon,
  CpuChipIcon,
  LightBulbIcon,
  TrophyIcon,
  ChartBarIcon,
  DocumentTextIcon,
  RocketLaunchIcon,
  FunnelIcon,
  MicrophoneIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  posted: string;
  description: string;
  matchScore: number;
  isAIRecommended: boolean;
  isSaved: boolean;
  isApplied: boolean;
  tags: string[];
}

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [showSkillSuggestions, setShowSkillSuggestions] = useState(false);
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);
  const [skillSuggestions, setSkillSuggestions] = useState<string[]>([]);
  const [locationSuggestions, setLocationSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  // Autocomplete data
  const skillOptions = [
    'React', 'Node.js', 'TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'C#',
    'AWS', 'Azure', 'Docker', 'Kubernetes', 'Git', 'SQL', 'MongoDB', 'PostgreSQL',
    'Machine Learning', 'Data Science', 'AI', 'TensorFlow', 'PyTorch', 'Pandas',
    'Product Management', 'UX Design', 'UI Design', 'Figma', 'Sketch', 'Adobe XD',
    'DevOps', 'CI/CD', 'Jenkins', 'Terraform', 'Ansible', 'Linux', 'Unix',
    'Frontend', 'Backend', 'Full Stack', 'Mobile Development', 'iOS', 'Android',
    'Web Development', 'API Development', 'Microservices', 'REST', 'GraphQL',
    'Agile', 'Scrum', 'Project Management', 'Leadership', 'Team Management'
  ];

  const locationOptions = [
    'San Francisco, CA', 'New York, NY', 'Los Angeles, CA', 'Seattle, WA',
    'Austin, TX', 'Boston, MA', 'Chicago, IL', 'Denver, CO', 'Miami, FL',
    'Remote', 'Hybrid', 'On-site', 'United States', 'Canada', 'Europe',
    'Mountain View, CA', 'Menlo Park, CA', 'Cupertino, CA', 'Redmond, WA',
    'Portland, OR', 'Phoenix, AZ', 'Dallas, TX', 'Atlanta, GA', 'Nashville, TN'
  ];

  // Mock job data
  const mockJobs: Job[] = [
    {
      id: '1',
      title: 'Senior Software Engineer',
      company: 'Google',
      location: 'Mountain View, CA',
      salary: '$150,000 - $200,000',
      type: 'full-time',
      posted: '2 days ago',
      description: 'Join our team to build scalable web applications using modern technologies. You will work on cutting-edge projects that impact millions of users worldwide.',
      matchScore: 95,
      isAIRecommended: true,
      isSaved: false,
      isApplied: false,
      tags: ['React', 'Node.js', 'TypeScript', 'AWS']
    },
    {
      id: '2',
      title: 'Product Manager',
      company: 'Meta',
      location: 'Menlo Park, CA',
      salary: '$130,000 - $180,000',
      type: 'full-time',
      posted: '1 day ago',
      description: 'Lead product development for our social media platform. Drive innovation and user engagement across our suite of products.',
      matchScore: 88,
      isAIRecommended: true,
      isSaved: false,
      isApplied: false,
      tags: ['Product Management', 'Analytics', 'User Research']
    },
    {
      id: '3',
      title: 'UX Designer',
      company: 'Apple',
      location: 'Cupertino, CA',
      salary: '$120,000 - $160,000',
      type: 'full-time',
      posted: '3 days ago',
      description: 'Design intuitive user experiences for our mobile applications. Create beautiful, functional interfaces that delight users.',
      matchScore: 92,
      isAIRecommended: false,
      isSaved: false,
      isApplied: false,
      tags: ['UX Design', 'Figma', 'User Testing']
    },
    {
      id: '4',
      title: 'Data Scientist',
      company: 'Netflix',
      location: 'Los Gatos, CA',
      salary: '$140,000 - $190,000',
      type: 'full-time',
      posted: '4 days ago',
      description: 'Analyze user behavior and content performance to drive business decisions. Work with massive datasets to uncover insights.',
      matchScore: 87,
      isAIRecommended: true,
      isSaved: false,
      isApplied: false,
      tags: ['Data Science', 'Python', 'Machine Learning']
    },
    {
      id: '5',
      title: 'DevOps Engineer',
      company: 'Amazon',
      location: 'Seattle, WA',
      salary: '$135,000 - $185,000',
      type: 'full-time',
      posted: '5 days ago',
      description: 'Manage cloud infrastructure and deployment pipelines. Ensure high availability and scalability of our services.',
      matchScore: 90,
      isAIRecommended: true,
      isSaved: false,
      isApplied: false,
      tags: ['DevOps', 'AWS', 'Docker', 'Kubernetes']
    },
    {
      id: '6',
      title: 'Frontend Developer',
      company: 'Spotify',
      location: 'New York, NY',
      salary: '$110,000 - $150,000',
      type: 'full-time',
      posted: '1 week ago',
      description: 'Build responsive user interfaces for our music streaming platform. Create engaging user experiences.',
      matchScore: 85,
      isAIRecommended: false,
      isSaved: false,
      isApplied: false,
      tags: ['Frontend', 'React', 'JavaScript', 'CSS']
    }
  ];

  useEffect(() => {
    // Load initial jobs from API
    loadJobs();
  }, []);

  const loadJobs = async (searchParams?: { query?: string; location?: string }) => {
    setIsLoading(true);
    setSearchError(null);
    
    try {
      const response = await apiClient.searchJobs({
        query: searchParams?.query || searchQuery || 'python developer',
        location: searchParams?.location || location || '',
        limit: 50,
        sources: ['adzuna', 'remotive', 'themuse', 'github', 'usajobs', 'free_boards', 'indeed', 'linkedin']
      });

      if (response.success) {
        const apiJobs = response.data.data.map((job: any) => ({
          id: job.id || Math.random().toString(),
          title: job.title || 'Job Title',
          company: job.company_name || 'Company',
          location: job.location || 'Location',
          salary: job.min_salary && job.max_salary ? `$${job.min_salary.toLocaleString()} - $${job.max_salary.toLocaleString()}` : 'Salary not specified',
          type: job.job_type || 'full-time',
          posted: job.posted_date || job.created_at || 'Recently',
          description: job.description || 'No description available',
          matchScore: Math.floor(Math.random() * 30) + 70, // 70-100% match
          isAIRecommended: Math.random() > 0.5,
          isSaved: false,
          isApplied: false,
          tags: job.skills_required || ['Python', 'Development'],
          experience: job.experience_level || '2+ years',
          skills: job.skills_required || ['Python', 'Programming']
        }));
        
        setJobs(apiJobs);
        setFilteredJobs(apiJobs);
        console.log(`✅ Loaded ${apiJobs.length} real jobs from API`);
        console.log('🔍 Search params:', { query: searchParams?.query || searchQuery, location: searchParams?.location || location });
        console.log('📍 Job locations:', apiJobs.map(job => job.location));
      } else {
        throw new Error(response.message || 'Failed to load jobs');
      }
    } catch (error) {
      console.error('❌ Error loading jobs:', error);
      setSearchError('Failed to load jobs. Please try again.');
      // Fallback to mock data if API fails
      setJobs(mockJobs);
      setFilteredJobs(mockJobs);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle skill autocomplete
  const handleSkillInputChange = (value: string) => {
    setSearchQuery(value);
    if (value.length >= 1) {
      const filtered = skillOptions.filter(skill =>
        skill.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 8);
      console.log('Skill suggestions:', filtered);
      setSkillSuggestions(filtered);
      setShowSkillSuggestions(filtered.length > 0);
    } else {
      setShowSkillSuggestions(false);
      setSkillSuggestions([]);
    }
  };

  // Handle location autocomplete
  const handleLocationInputChange = (value: string) => {
    setLocation(value);
    if (value.length >= 1) {
      const filtered = locationOptions.filter(loc =>
        loc.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 8);
      console.log('Location suggestions:', filtered);
      setLocationSuggestions(filtered);
      setShowLocationSuggestions(filtered.length > 0);
    } else {
      setShowLocationSuggestions(false);
      setLocationSuggestions([]);
    }
  };

  // Select skill suggestion
  const selectSkillSuggestion = (skill: string) => {
    setSearchQuery(skill);
    setShowSkillSuggestions(false);
    setSkillSuggestions([]);
  };

  // Select location suggestion
  const selectLocationSuggestion = (location: string) => {
    setLocation(location);
    setShowLocationSuggestions(false);
    setLocationSuggestions([]);
  };

  useEffect(() => {
    // If we have API results, don't apply additional filtering
    // The API already filters by query and location
    if (jobs.length > 0 && jobs[0].id && jobs[0].id.length > 10) {
      // This is likely API data (has long UUID), don't filter
      setFilteredJobs(jobs);
      return;
    }

    // Only apply frontend filtering for mock data or when no API results
    let filtered = jobs;

    if (searchQuery && searchQuery.trim()) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (location && location.trim()) {
      filtered = filtered.filter(job =>
        job.location.toLowerCase().includes(location.toLowerCase()) ||
        job.location.toLowerCase().includes('remote')
      );
    }

    setFilteredJobs(filtered);
  }, [searchQuery, location, jobs]);

  const handleSaveJob = (jobId: string) => {
    setJobs(prev => prev.map(job =>
      job.id === jobId ? { ...job, isSaved: !job.isSaved } : job
    ));
  };

  const handleApplyJob = (jobId: string) => {
    setJobs(prev => prev.map(job =>
      job.id === jobId ? { ...job, isApplied: true } : job
    ));
  };

  const getJobTypeColor = (type: string) => {
    switch (type) {
      case 'full-time': return 'bg-green-100 text-green-800';
      case 'part-time': return 'bg-blue-100 text-blue-800';
      case 'contract': return 'bg-orange-100 text-orange-800';
      case 'remote': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-500';
    if (score >= 80) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <Layout
      title="Find Jobs - JobGenie"
      description="Discover your next career opportunity with AI-powered job matching and personalized recommendations."
      requireAuth={true}
    >
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl font-bold mb-4"
            >
              Find Your <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Dream Job</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-gray-300"
            >
              AI-powered job matching with personalized recommendations
            </motion.p>
          </div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-card p-6 rounded-2xl border border-white/20 mb-8"
          >
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSkillInputChange(e.target.value)}
                    onFocus={() => {
                      if (searchQuery.length >= 1 && skillSuggestions.length > 0) {
                        setShowSkillSuggestions(true);
                      }
                    }}
                    onBlur={() => {
                      setTimeout(() => setShowSkillSuggestions(false), 300);
                    }}
                    placeholder="Job title, company, or keywords..."
                    className="w-full pl-14 pr-16 py-3 border border-white/20 rounded-xl bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <motion.button
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-lg bg-white/10 text-gray-400 hover:bg-white/20 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <MicrophoneIcon className="w-4 h-4" />
                  </motion.button>
                  
                  {/* Debug indicator */}
                  {showSkillSuggestions && (
                    <div className="absolute -top-8 left-0 text-xs text-yellow-400 bg-yellow-900/50 px-2 py-1 rounded">
                      {skillSuggestions.length} suggestions
                    </div>
                  )}
                  
                  {/* Skill Suggestions Dropdown */}
                  {showSkillSuggestions && skillSuggestions.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-2xl z-[9999] max-h-60 overflow-y-auto"
                    >
                      {skillSuggestions.map((skill, index) => (
                        <motion.button
                          key={skill}
                          onClick={() => selectSkillSuggestion(skill)}
                          className="w-full px-4 py-3 text-left text-gray-800 hover:bg-blue-50 transition-colors flex items-center space-x-2 border-b border-gray-100 last:border-b-0"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <MagnifyingGlassIcon className="w-4 h-4 text-gray-400" />
                          <span>{skill}</span>
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>

              <div className="lg:w-80">
                <div className="relative">
                  <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => handleLocationInputChange(e.target.value)}
                    onFocus={() => {
                      if (location.length >= 1 && locationSuggestions.length > 0) {
                        setShowLocationSuggestions(true);
                      }
                    }}
                    onBlur={() => {
                      setTimeout(() => setShowLocationSuggestions(false), 300);
                    }}
                    placeholder="Location"
                    className="w-full pl-14 pr-4 py-3 border border-white/20 rounded-xl bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  
                  {/* Debug indicator */}
                  {showLocationSuggestions && (
                    <div className="absolute -top-8 left-0 text-xs text-yellow-400 bg-yellow-900/50 px-2 py-1 rounded">
                      {locationSuggestions.length} suggestions
                    </div>
                  )}
                  
                  {/* Location Suggestions Dropdown */}
                  {showLocationSuggestions && locationSuggestions.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-2xl z-[9999] max-h-60 overflow-y-auto"
                    >
                      {locationSuggestions.map((loc, index) => (
                        <motion.button
                          key={loc}
                          onClick={() => selectLocationSuggestion(loc)}
                          className="w-full px-4 py-3 text-left text-gray-800 hover:bg-blue-50 transition-colors flex items-center space-x-2 border-b border-gray-100 last:border-b-0"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <MapPinIcon className="w-4 h-4 text-gray-400" />
                          <span>{loc}</span>
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <motion.button
                  className="flex items-center space-x-2 px-4 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FunnelIcon className="w-5 h-5" />
                  <span>Filters</span>
                </motion.button>

                <motion.button
                  onClick={() => {
                    setSearchQuery('');
                    setLocation('');
                    setShowSkillSuggestions(false);
                    setShowLocationSuggestions(false);
                  }}
                  className="flex items-center space-x-2 px-4 py-3 bg-red-500/20 text-red-300 rounded-xl hover:bg-red-500/30 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <XMarkIcon className="w-5 h-5" />
                  <span>Clear</span>
                </motion.button>

                <motion.button
                  onClick={async () => {
                    if (!searchQuery.trim()) {
                      setSearchError('Please enter a job title or keyword');
                      return;
                    }
                    await loadJobs({ query: searchQuery, location: location });
                  }}
                  disabled={isLoading}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-200 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: isLoading ? 1 : 1.02 }}
                  whileTap={{ scale: isLoading ? 1 : 0.98 }}
                >
                  {isLoading ? 'Searching...' : 'Search'}
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Job Results */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Job List */}
            <div className="lg:col-span-2 space-y-4">
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-white mb-2">
                  {isLoading ? 'Searching...' : `${filteredJobs.length} Jobs Found`}
                </h2>
                <p className="text-gray-300">
                  {isLoading ? 'Searching job portals...' : `Showing results for ${searchQuery || 'all jobs'}`}
                </p>
                {searchError && (
                  <div className="mt-2 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300">
                    {searchError}
                  </div>
                )}
              </div>

              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass-card p-6 rounded-2xl border border-white/20"
                    >
                      <div className="animate-pulse">
                        <div className="h-4 bg-white/20 rounded w-3/4 mb-4"></div>
                        <div className="h-3 bg-white/20 rounded w-1/2 mb-2"></div>
                        <div className="h-3 bg-white/20 rounded w-2/3"></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : filteredJobs.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BriefcaseIcon className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">No Jobs Found</h3>
                  <p className="text-gray-300 mb-4">
                    No jobs found for "{searchQuery}". Try different keywords or check back later.
                  </p>
                  <motion.button
                    onClick={() => loadJobs()}
                    className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Refresh Jobs
                  </motion.button>
                </div>
              ) : (
                filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 rounded-2xl border border-white/20 hover:border-white/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold text-white">
                          {job.title}
                        </h3>
                        {job.isAIRecommended && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="flex items-center space-x-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-semibold"
                          >
                            <SparklesIcon className="w-3 h-3" />
                            <span>AI Recommended</span>
                          </motion.div>
                        )}
                      </div>
                      <div className="flex items-center space-x-4 text-gray-300 mb-2">
                        <div className="flex items-center space-x-1">
                          <BuildingOfficeIcon className="w-4 h-4" />
                          <span>{job.company}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPinIcon className="w-4 h-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <ClockIcon className="w-4 h-4" />
                          <span>{job.posted}</span>
                        </div>
                      </div>
                      <p className="text-gray-300 text-sm mb-3">
                        {job.description}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`text-right ${getMatchScoreColor(job.matchScore)}`}>
                        <div className="text-2xl font-bold">{job.matchScore}%</div>
                        <div className="text-xs">Match</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getJobTypeColor(job.type)}`}>
                        {job.type.replace('-', ' ')}
                      </span>
                      <div className="flex items-center space-x-1 text-green-400">
                        <CurrencyDollarIcon className="w-4 h-4" />
                        <span className="font-semibold">{job.salary}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <motion.button
                        onClick={() => handleSaveJob(job.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          job.isSaved
                            ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                            : 'bg-white/10 text-gray-400 hover:bg-white/20'
                        }`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <HeartIcon className={`w-5 h-5 ${job.isSaved ? 'fill-current' : ''}`} />
                      </motion.button>

                      <motion.button
                        onClick={() => handleApplyJob(job.id)}
                        disabled={job.isApplied}
                        className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                          job.isApplied
                            ? 'bg-green-500/20 text-green-400 cursor-not-allowed'
                            : 'bg-blue-500 text-white hover:bg-blue-600'
                        }`}
                        whileHover={{ scale: job.isApplied ? 1 : 1.02 }}
                        whileTap={{ scale: job.isApplied ? 1 : 0.98 }}
                      >
                        {job.isApplied ? (
                          <div className="flex items-center space-x-1">
                            <CheckIcon className="w-4 h-4" />
                            <span>Applied</span>
                          </div>
                        ) : (
                          'Apply Now'
                        )}
                      </motion.button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-white/10 text-gray-300 rounded-md text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))
              )}
            </div>

            {/* AI Recommendations Sidebar */}
            <div className="space-y-6">
              <div className="glass-card p-6 rounded-2xl border border-white/20">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <CpuChipIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    AI Insights
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                    <div className="flex items-center space-x-2 mb-2">
                      <LightBulbIcon className="w-5 h-5 text-blue-400" />
                      <span className="font-semibold text-blue-300">Pro Tip</span>
                    </div>
                    <p className="text-sm text-blue-200">
                      Your profile matches 95% with Software Engineer roles. Consider highlighting your React and TypeScript experience.
                    </p>
                  </div>
                  <div className="p-4 bg-green-500/10 rounded-xl border border-green-500/20">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrophyIcon className="w-5 h-5 text-green-400" />
                      <span className="font-semibold text-green-300">Success Rate</span>
                    </div>
                    <p className="text-sm text-green-200">
                      Users with similar profiles have a 78% interview success rate.
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 rounded-2xl border border-white/20">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <motion.button
                    className="w-full flex items-center space-x-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <DocumentTextIcon className="w-5 h-5 text-blue-400" />
                    <span className="text-gray-300">Optimize Resume</span>
                  </motion.button>
                  <motion.button
                    className="w-full flex items-center space-x-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ChartBarIcon className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">View Analytics</span>
                  </motion.button>
                  <motion.button
                    className="w-full flex items-center space-x-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <RocketLaunchIcon className="w-5 h-5 text-purple-400" />
                    <span className="text-gray-300">Auto Apply</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
