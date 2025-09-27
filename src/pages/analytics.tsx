import React, { useState, useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import { motion } from 'framer-motion';
import {
  ChartBarIcon,
  ArrowTrendingUpIcon,
  BriefcaseIcon,
  CalendarDaysIcon,
  CurrencyDollarIcon,
  UserIcon,
  ClockIcon,
  StarIcon,
  CheckIcon,
  ArrowRightIcon,
  LightBulbIcon,
  TrophyIcon,
  BoltIcon,
  UserPlusIcon,
  GlobeAltIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  WrenchScrewdriverIcon,
  PuzzlePieceIcon,
  BeakerIcon,
  CommandLineIcon,
  ShieldCheckIcon,
  BellIcon,
  EyeIcon,
  HeartIcon,
  FireIcon,
  SunIcon,
  MoonIcon,
  Bars3Icon,
  XMarkIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  VolumeUpIcon,
  VolumeOffIcon,
  AdjustmentsHorizontalIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('30d');
  const [analytics, setAnalytics] = useState({
    applications: 47,
    interviews: 12,
    offers: 3,
    responseRate: 85,
    avgResponseTime: 2.5,
    topSkills: ['React', 'Node.js', 'TypeScript', 'AWS'],
    salaryRange: [120000, 180000],
    companies: ['Google', 'Meta', 'Apple', 'Microsoft']
  });

  const metrics = [
    {
      title: 'Applications Sent',
      value: analytics.applications,
      change: '+12%',
      trend: 'up',
      icon: BriefcaseIcon,
      color: 'blue'
    },
    {
      title: 'Interviews Scheduled',
      value: analytics.interviews,
      change: '+25%',
      trend: 'up',
      icon: CalendarDaysIcon,
      color: 'green'
    },
    {
      title: 'Job Offers',
      value: analytics.offers,
      change: '+50%',
      trend: 'up',
      icon: TrophyIcon,
      color: 'purple'
    },
    {
      title: 'Response Rate',
      value: `${analytics.responseRate}%`,
      change: '+8%',
      trend: 'up',
      icon: ArrowTrendingUpIcon,
      color: 'orange'
    }
  ];

  const recentActivity = [
    {
      id: '1',
      action: 'Applied to Senior Software Engineer at Google',
      time: '2 hours ago',
      status: 'success',
      type: 'application'
    },
    {
      id: '2',
      action: 'Interview scheduled with Meta for Product Manager role',
      time: '1 day ago',
      status: 'success',
      type: 'interview'
    },
    {
      id: '3',
      action: 'Received job offer from Apple',
      time: '3 days ago',
      status: 'success',
      type: 'offer'
    },
    {
      id: '4',
      action: 'Resume optimized for ATS compatibility',
      time: '1 week ago',
      status: 'success',
      type: 'optimization'
    }
  ];

  return (
    <Layout
      title="Analytics - JobGenie"
      description="Track your job search performance with detailed analytics"
      requireAuth={true}
    >
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <ChartBarIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold">Analytics Dashboard</h1>
                  <p className="text-xl text-gray-300">Track your job search performance</p>
                </div>
              </div>
            </motion.div>

            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
            </div>
          </div>

          {/* Metrics Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl border border-white/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 bg-${metric.color}-500/20 rounded-xl flex items-center justify-center`}>
                    <metric.icon className={`w-5 h-5 text-${metric.color}-400`} />
                  </div>
                  <div className={`text-sm font-semibold ${
                    metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {metric.change}
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-2">{metric.value}</div>
                <div className="text-sm text-gray-300">{metric.title}</div>
              </motion.div>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Performance Chart */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="glass-card p-6 rounded-2xl border border-white/20"
            >
              <h3 className="text-xl font-semibold mb-6">Application Trends</h3>
              <div className="h-64 bg-white/5 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <ChartBarIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">Chart visualization would go here</p>
                </div>
              </div>
            </motion.div>

            {/* Top Skills */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="glass-card p-6 rounded-2xl border border-white/20"
            >
              <h3 className="text-xl font-semibold mb-6">Top Skills in Demand</h3>
              <div className="space-y-4">
                {analytics.topSkills.map((skill, index) => (
                  <div key={skill} className="flex items-center justify-between">
                    <span className="text-white">{skill}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-2 bg-white/10 rounded-full">
                        <div 
                          className="h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                          style={{ width: `${(index + 1) * 20}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-300">{(index + 1) * 20}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="glass-card p-6 rounded-2xl border border-white/20"
            >
              <h3 className="text-xl font-semibold mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-3 p-3 bg-white/5 rounded-xl"
                  >
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.status === 'success' ? 'bg-green-400' : 'bg-yellow-400'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm text-white">{activity.action}</p>
                      <p className="text-xs text-gray-400">{activity.time}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      activity.type === 'application' ? 'bg-blue-500/20 text-blue-300' :
                      activity.type === 'interview' ? 'bg-green-500/20 text-green-300' :
                      activity.type === 'offer' ? 'bg-purple-500/20 text-purple-300' :
                      'bg-orange-500/20 text-orange-300'
                    }`}>
                      {activity.type}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Salary Insights */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="glass-card p-6 rounded-2xl border border-white/20"
            >
              <h3 className="text-xl font-semibold mb-6">Salary Insights</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Expected Range</span>
                  <span className="text-white font-semibold">
                    ${analytics.salaryRange[0].toLocaleString()} - ${analytics.salaryRange[1].toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Market Average</span>
                  <span className="text-white font-semibold">$145,000</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Your Position</span>
                  <span className="text-green-400 font-semibold">Above Average</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}


