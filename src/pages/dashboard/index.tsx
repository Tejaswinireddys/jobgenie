import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import Layout from '@/components/layout/Layout';
import { useRequireAuth } from '@/hooks/useAuth';
import api from '@/lib/api';
// Inline icon components to avoid webpack issues
const BriefcaseIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
  </svg>
);

const ChartBarIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const DocumentTextIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const StarIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

const TrendingUpIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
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

export default function DashboardPage() {
  const { user } = useRequireAuth();
  const router = useRouter();
  
  // Fetch real dashboard data
  const { data: dashboardStats, isLoading: statsLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: () => api.getDashboardStats(),
    enabled: !!user,
  });

  // Fetch recent applications for activity
  const { data: applicationsData, isLoading: applicationsLoading } = useQuery({
    queryKey: ['recent-applications'],
    queryFn: () => api.getApplications({ limit: 5, sortBy: 'created_at', sortOrder: 'desc' }),
    enabled: !!user,
  });

  // Fetch job matches
  const { data: matchesData, isLoading: matchesLoading } = useQuery({
    queryKey: ['recent-matches'],
    queryFn: () => api.getJobMatches({ limit: 10 }),
    enabled: !!user,
  });

  const isLoading = statsLoading || applicationsLoading || matchesLoading;

  // Calculate real stats
  const applications = applicationsData?.data || [];
  const matches = matchesData?.data || [];
  const stats = dashboardStats?.data;

  const activeApplications = applications.filter((app: any) => 
    ['submitted', 'under_review', 'interview_scheduled'].includes(app.status)
  );
  
  const interviewApplications = applications.filter((app: any) => 
    ['interview_scheduled', 'interviewed'].includes(app.status)
  );
  
  const interviewRate = applications.length > 0 ? 
    Math.round((interviewApplications.length / applications.length) * 100) : 0;

  // Get today's matches
  const today = new Date().toDateString();
  const todayMatches = matches.filter((match: any) => 
    new Date(match.created_at).toDateString() === today
  );

  const quickStats = [
    {
      name: 'Total Applications',
      value: applications.length.toString(),
      icon: BriefcaseIcon,
      change: stats?.applications_this_month > stats?.applications_last_month ? 
        `+${Math.round(((stats?.applications_this_month - stats?.applications_last_month) / stats?.applications_last_month) * 100) || 0}%` : 
        '0%',
      changeType: 'positive' as const,
      color: 'bg-blue-500',
    },
    {
      name: 'Active Applications',
      value: activeApplications.length.toString(),
      icon: ClockIcon,
      change: '+0%', // Would need historical data for accurate calculation
      changeType: 'neutral' as const,
      color: 'bg-yellow-500',
    },
    {
      name: 'Interview Rate',
      value: `${interviewRate}%`,
      icon: TrendingUpIcon,
      change: '+0%', // Would need historical data
      changeType: 'neutral' as const,
      color: 'bg-green-500',
    },
    {
      name: 'New Matches Today',
      value: todayMatches.length.toString(),
      icon: StarIcon,
      change: `+${todayMatches.length}`,
      changeType: 'positive' as const,
      color: 'bg-purple-500',
    },
  ];

  // Create real recent activity from applications and matches
  const recentActivity = [
    ...applications.slice(0, 3).map((app: any) => ({
      id: `app-${app.id}`,
      title: getActivityTitle(app.status),
      description: `${app.job?.title} at ${app.job?.company_name}`,
      timestamp: app.updated_at || app.created_at,
      type: 'application'
    })),
    ...todayMatches.slice(0, 2).map((match: any) => ({
      id: `match-${match.id}`,
      title: 'New Job Match Found',
      description: `${Math.round(match.match_score)}% match for ${match.job?.title}`,
      timestamp: match.created_at,
      type: 'match'
    }))
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  function getActivityTitle(status: string) {
    switch (status) {
      case 'submitted': return 'Application Submitted';
      case 'under_review': return 'Application Under Review';
      case 'interview_scheduled': return 'Interview Scheduled';
      case 'interviewed': return 'Interview Completed';
      case 'offer_received': return 'Job Offer Received';
      case 'accepted': return 'Job Offer Accepted';
      case 'rejected': return 'Application Rejected';
      default: return 'Application Updated';
    }
  }

  // Quick action handlers
  const handleFindMatches = async () => {
    try {
      await api.runJobMatching();
      router.push('/jobs');
    } catch (error) {
      console.error('Error finding matches:', error);
      router.push('/jobs');
    }
  };

  const handleCreateResume = () => {
    router.push('/resumes');
  };

  const handleBrowseApplications = () => {
    router.push('/applications');
  };

  const handleViewAnalytics = () => {
    router.push('/analytics');
  };

  if (isLoading) {
    return (
      <Layout
        title="Dashboard - JobGenie"
        showSidebar={true}
        requireAuth={true}
      >
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      title="Dashboard - JobGenie"
      description="Track your job search progress and analytics"
      showSidebar={true}
      requireAuth={true}
    >
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <motion.h1 
              className="heading-2 text-gray-900"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Dashboard
            </motion.h1>
            <motion.p 
              className="mt-2 text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Welcome back! Here's what's happening with your job search.
            </motion.p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {quickStats.map((stat, index) => (
              <motion.div
                key={stat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-hover-glow glass-card p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                  </div>
                  <motion.div 
                    className={`${stat.color} p-3 rounded-xl`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <stat.icon className="w-6 h-6 text-white" />
                  </motion.div>
                </div>
                <div className="mt-4 flex items-center">
                  <motion.span
                    className="text-sm font-medium text-green-600"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {stat.change}
                  </motion.span>
                  <span className="text-sm text-gray-500 ml-2">from last month</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="heading-4 text-gray-900">Recent Activity</h3>
                <motion.button 
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View all
                </motion.button>
              </div>
              <div className="space-y-4 max-h-80 overflow-y-auto">
                {recentActivity.map((activity, index) => (
                  <motion.div 
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start space-x-3 p-4 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                  >
                    <div className="flex-shrink-0">
                      <CheckCircleIcon className="w-5 h-5 text-green-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.title}
                      </p>
                      <p className="text-sm text-gray-500">
                        {activity.description}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(activity.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6"
            >
              <h3 className="heading-4 text-gray-900 mb-6">Quick Actions</h3>
              <div className="space-y-4">
                <motion.button 
                  onClick={handleFindMatches}
                  className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 rounded-xl transition-all duration-300"
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <StarIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-semibold text-gray-900">Find New Matches</div>
                    <div className="text-sm text-gray-500">Get AI-powered job recommendations</div>
                  </div>
                </motion.button>

                <motion.button 
                  onClick={handleCreateResume}
                  className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 rounded-xl transition-all duration-300"
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                    <DocumentTextIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-semibold text-gray-900">Create Resume</div>
                    <div className="text-sm text-gray-500">Build ATS-optimized resume</div>
                  </div>
                </motion.button>

                <motion.button 
                  onClick={handleBrowseApplications}
                  className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 rounded-xl transition-all duration-300"
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <BriefcaseIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-semibold text-gray-900">Browse Applications</div>
                    <div className="text-sm text-gray-500">Track application progress</div>
                  </div>
                </motion.button>

                <motion.button 
                  onClick={handleViewAnalytics}
                  className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200 rounded-xl transition-all duration-300"
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <ChartBarIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-semibold text-gray-900">View Analytics</div>
                    <div className="text-sm text-gray-500">Get market insights</div>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Welcome Message */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 glass-card p-8 text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <StarIcon className="w-16 h-16 text-primary-500 mx-auto mb-4" />
            </motion.div>
            <h2 className="heading-3 text-gray-900 mb-4">Your Job Search Journey Starts Here</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Welcome to JobGenie! This dashboard will show real-time analytics and progress as you start applying to jobs. 
              Use our AI-powered features to accelerate your job search and land your dream role.
            </p>
            <motion.div className="mt-6">
              <motion.button
                onClick={() => router.push('/jobs')}
                className="btn-primary-glow px-8 py-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Job Search
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}