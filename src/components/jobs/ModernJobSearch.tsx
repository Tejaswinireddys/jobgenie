import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  MapPinIcon,
  BriefcaseIcon,
  ClockIcon,
  CurrencyDollarIcon,
  BuildingOfficeIcon,
  StarIcon,
  HeartIcon,
  ShareIcon,
  EyeIcon,
  CheckIcon,
  XMarkIcon,
  SparklesIcon,
  CpuChipIcon,
  LightBulbIcon,
  RocketLaunchIcon,
  ChartBarIcon,
  DocumentTextIcon,
  UserIcon,
  GlobeAltIcon,
  AcademicCapIcon,
  FireIcon,
  TrophyIcon,
  BoltIcon,
  ArrowTrendingUpIcon,
  UserPlusIcon,
  CalendarDaysIcon,
  WrenchScrewdriverIcon,
  PuzzlePieceIcon,
  BeakerIcon,
  CommandLineIcon,
  ShieldCheckIcon,
  BellIcon,
  Cog6ToothIcon,
  MicrophoneIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  VolumeUpIcon,
  VolumeOffIcon,
  AdjustmentsHorizontalIcon,
  CogIcon,
  InformationCircleIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  QuestionMarkCircleIcon,
  ChatBubbleLeftIcon,
  ChatBubbleLeftRightIcon as ChatIcon,
  MicrophoneIcon as MicIcon,
  PaperAirplaneIcon as SendIcon,
  SparklesIcon as SparkleIcon,
  UserIcon as UserIconAlt,
  CpuChipIcon as ChipIcon,
  LightBulbIcon as BulbIcon,
  RocketLaunchIcon as RocketIcon,
  ChartBarIcon as AnalyticsIcon,
  BriefcaseIcon as JobIcon,
  DocumentTextIcon as DocumentIcon,
  HeartIcon as HeartIconAlt,
  FireIcon as FireIconAlt,
  TrophyIcon as TrophyIconAlt,
  StarIcon as StarIconAlt,
  CheckIcon as CheckIconAlt,
  BoltIcon as BoltIconAlt,
  ArrowTrendingUpIcon as TrendIcon,
  UserPlusIcon as UserPlusIconAlt,
  GlobeAltIcon as GlobeIcon,
  BuildingOfficeIcon as BuildingIcon,
  AcademicCapIcon as CapIcon,
  CurrencyDollarIcon as MoneyIcon,
  CalendarDaysIcon as CalendarIcon,
  WrenchScrewdriverIcon as WrenchIcon,
  PuzzlePieceIcon as PuzzleIcon,
  BeakerIcon as BeakerIconAlt,
  EyeIcon as EyeIconAlt,
  CommandLineIcon as TerminalIcon,
  ShieldCheckIcon as ShieldIcon,
  BellIcon as NotificationIcon,
  Cog6ToothIcon as SettingsIcon,
  MagnifyingGlassIcon as SearchIcon,
  HomeIcon as HomeIconAlt,
  UserGroupIcon as TeamIcon,
  PlayIcon as PlayIconAlt,
  PauseIcon as PauseIconAlt,
  StopIcon as StopIconAlt,
  SpeakerWaveIcon as SpeakerIcon,
  SpeakerXMarkIcon as SpeakerOffIcon,
  VolumeUpIcon as VolumeIcon,
  VolumeOffIcon as VolumeOffIconAlt,
  AdjustmentsHorizontalIcon as AdjustIcon,
  CogIcon as CogIconAlt,
  InformationCircleIcon as InfoIcon,
  ExclamationTriangleIcon as WarningIcon,
  CheckCircleIcon as SuccessIcon,
  XCircleIcon as ErrorIcon,
  QuestionMarkCircleIcon as QuestionIcon,
  ChatBubbleLeftIcon as ChatLeftIcon,
  FunnelIcon as FilterIcon,
  MapPinIcon as LocationIcon,
  ClockIcon as TimeIcon,
  CurrencyDollarIcon as SalaryIcon,
  BuildingOfficeIcon as CompanyIcon,
  ShareIcon as ShareIconAlt,
  EyeIcon as EyeIconAlt2
} from '@heroicons/react/24/outline';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  posted: string;
  description: string;
  requirements: string[];
  benefits: string[];
  matchScore: number;
  isAIRecommended: boolean;
  isSaved: boolean;
  isApplied: boolean;
  logo?: string;
  tags: string[];
  experience: string;
  skills: string[];
}

interface ModernJobSearchProps {
  className?: string;
}

const ModernJobSearch: React.FC<ModernJobSearchProps> = ({ className = '' }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isVoiceSearch, setIsVoiceSearch] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'relevance' | 'date' | 'salary' | 'match'>('relevance');

  // Mock data - in real app, this would come from API
  const mockJobs: Job[] = [
    {
      id: '1',
      title: 'Senior Software Engineer',
      company: 'Google',
      location: 'Mountain View, CA',
      salary: '$150,000 - $200,000',
      type: 'full-time',
      posted: '2 days ago',
      description: 'Join our team to build scalable web applications using modern technologies.',
      requirements: ['5+ years experience', 'React/Node.js', 'TypeScript', 'AWS'],
      benefits: ['Health insurance', '401k matching', 'Flexible hours', 'Remote work'],
      matchScore: 95,
      isAIRecommended: true,
      isSaved: false,
      isApplied: false,
      tags: ['React', 'Node.js', 'TypeScript', 'AWS'],
      experience: '5+ years',
      skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'AWS', 'Docker']
    },
    {
      id: '2',
      title: 'Product Manager',
      company: 'Meta',
      location: 'Menlo Park, CA',
      salary: '$130,000 - $180,000',
      type: 'full-time',
      posted: '1 day ago',
      description: 'Lead product development for our social media platform.',
      requirements: ['3+ years PM experience', 'Analytics skills', 'User research'],
      benefits: ['Stock options', 'Health insurance', 'Gym membership'],
      matchScore: 88,
      isAIRecommended: true,
      isSaved: false,
      isApplied: false,
      tags: ['Product Management', 'Analytics', 'User Research'],
      experience: '3+ years',
      skills: ['Product Strategy', 'Analytics', 'User Research', 'Agile', 'Figma']
    },
    {
      id: '3',
      title: 'UX Designer',
      company: 'Apple',
      location: 'Cupertino, CA',
      salary: '$120,000 - $160,000',
      type: 'full-time',
      posted: '3 days ago',
      description: 'Design intuitive user experiences for our mobile applications.',
      requirements: ['Portfolio required', 'Figma expertise', 'User testing'],
      benefits: ['Health insurance', '401k', 'Design budget'],
      matchScore: 92,
      isAIRecommended: false,
      isSaved: false,
      isApplied: false,
      tags: ['UX Design', 'Figma', 'User Testing'],
      experience: '4+ years',
      skills: ['Figma', 'Sketch', 'User Research', 'Prototyping', 'Design Systems']
    }
  ];

  useEffect(() => {
    setJobs(mockJobs);
    setFilteredJobs(mockJobs);
  }, []);

  useEffect(() => {
    let filtered = jobs;

    if (searchQuery) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (location) {
      filtered = filtered.filter(job =>
        job.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (selectedFilters.length > 0) {
      filtered = filtered.filter(job =>
        selectedFilters.some(filter => job.tags.includes(filter))
      );
    }

    // Sort jobs
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'match':
          return b.matchScore - a.matchScore;
        case 'salary':
          return parseInt(b.salary.replace(/[^0-9]/g, '')) - parseInt(a.salary.replace(/[^0-9]/g, ''));
        case 'date':
          return new Date(b.posted).getTime() - new Date(a.posted).getTime();
        default:
          return 0;
      }
    });

    setFilteredJobs(filtered);
  }, [searchQuery, location, selectedFilters, sortBy, jobs]);

  const handleSearch = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  const handleVoiceSearch = () => {
    setIsVoiceSearch(true);
    // Simulate voice recognition
    setTimeout(() => {
      setSearchQuery('Software Engineer');
      setIsVoiceSearch(false);
    }, 2000);
  };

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

  const filterOptions = [
    'React', 'Node.js', 'TypeScript', 'AWS', 'Python', 'Machine Learning',
    'Product Management', 'UX Design', 'Data Science', 'DevOps'
  ];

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
    <div className={`min-h-screen bg-gray-50 dark:bg-slate-900 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Find Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Dream Job</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            AI-powered job matching with personalized recommendations
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Job title, company, or keywords..."
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <motion.button
                  onClick={handleVoiceSearch}
                  className={`absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-lg transition-colors ${
                    isVoiceSearch ? 'bg-red-500 text-white' : 'bg-gray-100 dark:bg-gray-600 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-500'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MicrophoneIcon className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            <div className="lg:w-80">
              <div className="relative">
                <MapPinIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location"
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <motion.button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FunnelIcon className="w-5 h-5" />
                <span>Filters</span>
              </motion.button>

              <motion.button
                onClick={handleSearch}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-200 font-semibold"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Search
              </motion.button>
            </div>
          </div>

          {/* Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Sort by
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="relevance">Relevance</option>
                      <option value="match">Match Score</option>
                      <option value="date">Date Posted</option>
                      <option value="salary">Salary</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Job Type
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">All Types</option>
                      <option value="full-time">Full Time</option>
                      <option value="part-time">Part Time</option>
                      <option value="contract">Contract</option>
                      <option value="remote">Remote</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Skills
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {filterOptions.slice(0, 6).map((option) => (
                        <motion.button
                          key={option}
                          onClick={() => {
                            if (selectedFilters.includes(option)) {
                              setSelectedFilters(prev => prev.filter(f => f !== option));
                            } else {
                              setSelectedFilters(prev => [...prev, option]);
                            }
                          }}
                          className={`px-3 py-1 rounded-full text-sm transition-colors ${
                            selectedFilters.includes(option)
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {option}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Job List */}
          <div className="lg:col-span-2 space-y-4">
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg"
                  >
                    <div className="animate-pulse">
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
                      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-2"></div>
                      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedJob(job)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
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
                      <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-400">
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
                      <div className="flex items-center space-x-1 text-green-600">
                        <CurrencyDollarIcon className="w-4 h-4" />
                        <span className="font-semibold">{job.salary}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <motion.button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSaveJob(job.id);
                        }}
                        className={`p-2 rounded-lg transition-colors ${
                          job.isSaved
                            ? 'bg-red-100 text-red-500 hover:bg-red-200'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <HeartIcon className={`w-5 h-5 ${job.isSaved ? 'fill-current' : ''}`} />
                      </motion.button>

                      <motion.button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApplyJob(job.id);
                        }}
                        disabled={job.isApplied}
                        className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                          job.isApplied
                            ? 'bg-green-100 text-green-700 cursor-not-allowed'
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
                    {job.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md text-sm"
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
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <CpuChipIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  AI Insights
                </h3>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                  <div className="flex items-center space-x-2 mb-2">
                    <LightBulbIcon className="w-5 h-5 text-blue-500" />
                    <span className="font-semibold text-blue-700 dark:text-blue-300">Pro Tip</span>
                  </div>
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    Your profile matches 95% with Software Engineer roles. Consider highlighting your React and TypeScript experience.
                  </p>
                </div>
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrophyIcon className="w-5 h-5 text-green-500" />
                    <span className="font-semibold text-green-700 dark:text-green-300">Success Rate</span>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400">
                    Users with similar profiles have a 78% interview success rate.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <motion.button
                  className="w-full flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <DocumentTextIcon className="w-5 h-5 text-blue-500" />
                  <span className="text-gray-700 dark:text-gray-300">Optimize Resume</span>
                </motion.button>
                <motion.button
                  className="w-full flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ChartBarIcon className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700 dark:text-gray-300">View Analytics</span>
                </motion.button>
                <motion.button
                  className="w-full flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <RocketLaunchIcon className="w-5 h-5 text-purple-500" />
                  <span className="text-gray-700 dark:text-gray-300">Auto Apply</span>
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModernJobSearch;
