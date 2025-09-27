import { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { useRequireAuth } from '@/hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import {
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  BriefcaseIcon,
  EyeIcon,
  PaperAirplaneIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

export default function AnalyticsPage() {
  const { user } = useRequireAuth();
  const [timeRange, setTimeRange] = useState('30d');

  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['analytics-dashboard', timeRange],
    queryFn: () => api.getDashboardStats(),
    enabled: !!user,
  });

  const stats = dashboardData?.data || {};

  const quickStats = [
    {
      name: 'Total Applications',
      value: stats.total_applications || 0,
      change: '+12%',
      changeType: 'positive',
      icon: BriefcaseIcon,
    },
    {
      name: 'Response Rate',
      value: `${stats.response_rate || 0}%`,
      change: '+2.1%',
      changeType: 'positive', 
      icon: PaperAirplaneIcon,
    },
    {
      name: 'Interviews',
      value: stats.interviews || 0,
      change: '+4',
      changeType: 'positive',
      icon: CalendarIcon,
    },
    {
      name: 'Job Views',
      value: stats.job_views || 0,
      change: '+18%',
      changeType: 'positive',
      icon: EyeIcon,
    },
  ];

  const applicationsByStatus = [
    { status: 'Applied', count: stats.applied_count || 0, color: 'bg-blue-500' },
    { status: 'Interview', count: stats.interview_count || 0, color: 'bg-yellow-500' },
    { status: 'Offer', count: stats.offer_count || 0, color: 'bg-green-500' },
    { status: 'Rejected', count: stats.rejected_count || 0, color: 'bg-red-500' },
  ];

  const recentActivity = stats.recent_activity || [];

  return (
    <Layout
      title="Analytics - JobGenie"
      description="Track your job search performance and insights"
      showSidebar={true}
      requireAuth={true}
    >
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="heading-2 text-gray-900">Analytics</h1>
                <p className="mt-2 text-gray-600">
                  Track your job search performance and insights
                </p>
              </div>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="input-field w-auto"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {quickStats.map((stat, index) => (
              <motion.div
                key={stat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      <span className={`text-sm font-medium ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.changeType === 'positive' ? (
                          <ArrowTrendingUpIcon className="w-4 h-4 inline mr-1" />
                        ) : (
                          <ArrowTrendingDownIcon className="w-4 h-4 inline mr-1" />
                        )}
                        {stat.change}
                      </span>
                      <span className="text-sm text-gray-500 ml-2">vs last period</span>
                    </div>
                  </div>
                  <div className="p-3 bg-primary-100 rounded-lg">
                    <stat.icon className="w-6 h-6 text-primary-600" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Applications by Status */}
            <div className="lg:col-span-1">
              <div className="card p-6">
                <h3 className="heading-4 text-gray-900 mb-6">Applications by Status</h3>
                <div className="space-y-4">
                  {applicationsByStatus.map((item) => {
                    const total = applicationsByStatus.reduce((sum, app) => sum + app.count, 0);
                    const percentage = total > 0 ? (item.count / total) * 100 : 0;
                    
                    return (
                      <div key={item.status}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">{item.status}</span>
                          <span className="text-sm text-gray-900 font-semibold">{item.count}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${item.color}`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Application Timeline */}
            <div className="lg:col-span-2">
              <div className="card p-6">
                <h3 className="heading-4 text-gray-900 mb-6">Application Timeline</h3>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <ChartBarIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">Chart visualization coming soon</p>
                    <p className="text-sm text-gray-400">Track your application trends over time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card p-6">
            <h3 className="heading-4 text-gray-900 mb-6">Recent Activity</h3>
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center space-x-4 animate-pulse">
                    <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : recentActivity.length > 0 ? (
              <div className="space-y-4">
                {recentActivity.map((activity: any, index: number) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0">
                      {activity.type === 'application' && (
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <BriefcaseIcon className="w-5 h-5 text-blue-600" />
                        </div>
                      )}
                      {activity.type === 'interview' && (
                        <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                          <CalendarIcon className="w-5 h-5 text-yellow-600" />
                        </div>
                      )}
                      {activity.type === 'offer' && (
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <CheckCircleIcon className="w-5 h-5 text-green-600" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                      <p className="text-sm text-gray-500 flex items-center">
                        <ClockIcon className="w-4 h-4 mr-1" />
                        {activity.time_ago}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <ChartBarIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">No recent activity</p>
                <p className="text-sm text-gray-400">Start applying to jobs to see your activity here</p>
              </div>
            )}
          </div>

          {/* Insights Section */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-3">💡 Insights</h4>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>• Your response rate is above average (industry avg: 15%)</li>
                <li>• Best performing applications are on Tuesdays</li>
                <li>• Tech companies have higher response rates for you</li>
              </ul>
            </div>

            <div className="card p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <h4 className="font-semibold text-green-900 mb-3">📈 Recommendations</h4>
              <ul className="space-y-2 text-sm text-green-800">
                <li>• Apply to 5-10 jobs per week for optimal results</li>
                <li>• Follow up on applications after 1 week</li>
                <li>• Consider updating your resume for better ATS scores</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}