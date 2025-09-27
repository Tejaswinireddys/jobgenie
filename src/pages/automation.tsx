import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { motion } from 'framer-motion';
import {
  RocketLaunchIcon,
  Cog6ToothIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  CheckIcon,
  ClockIcon,
  ChartBarIcon,
  BriefcaseIcon,
  UserIcon,
  MapPinIcon,
  CurrencyDollarIcon,
  StarIcon,
  ArrowRightIcon,
  LightBulbIcon,
  TrophyIcon,
  BoltIcon,
  ArrowTrendingUpIcon,
  UserPlusIcon,
  GlobeAltIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  CalendarDaysIcon,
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
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  VolumeUpIcon,
  VolumeOffIcon,
  AdjustmentsHorizontalIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

export default function AutomationPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [automationStats, setAutomationStats] = useState({
    applicationsSent: 47,
    interviewsScheduled: 12,
    responseRate: 85,
    timeSaved: 40
  });

  const automationRules = [
    {
      id: '1',
      name: 'Software Engineer Jobs',
      status: 'active',
      criteria: 'React, Node.js, TypeScript',
      applications: 23,
      matches: 18
    },
    {
      id: '2',
      name: 'Remote Positions',
      status: 'active',
      criteria: 'Remote work, $100k+ salary',
      applications: 15,
      matches: 12
    },
    {
      id: '3',
      name: 'Startup Companies',
      status: 'paused',
      criteria: 'Series A/B startups, equity',
      applications: 9,
      matches: 6
    }
  ];

  const recentActivity = [
    {
      id: '1',
      action: 'Applied to Senior Software Engineer at Google',
      time: '2 hours ago',
      status: 'success'
    },
    {
      id: '2',
      action: 'Resume optimized for Product Manager role',
      time: '4 hours ago',
      status: 'success'
    },
    {
      id: '3',
      action: 'Interview scheduled with Meta',
      time: '1 day ago',
      status: 'success'
    }
  ];

  return (
    <Layout
      title="Job Automation - JobGenie"
      description="Automate your job search with AI-powered applications"
      requireAuth={true}
    >
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center justify-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                  <RocketLaunchIcon className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-4xl font-bold">Job Automation</h1>
              </div>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Let AI handle your job applications while you focus on what matters
              </p>
            </motion.div>
          </div>

          {/* Stats Overview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          >
            <div className="glass-card p-6 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <BriefcaseIcon className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold">Applications</h3>
              </div>
              <div className="text-3xl font-bold text-blue-400 mb-2">
                {automationStats.applicationsSent}
              </div>
              <p className="text-sm text-gray-300">Sent this week</p>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <CalendarDaysIcon className="w-5 h-5 text-green-400" />
                </div>
                <h3 className="text-lg font-semibold">Interviews</h3>
              </div>
              <div className="text-3xl font-bold text-green-400 mb-2">
                {automationStats.interviewsScheduled}
              </div>
              <p className="text-sm text-gray-300">Scheduled</p>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <ChartBarIcon className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold">Response Rate</h3>
              </div>
              <div className="text-3xl font-bold text-purple-400 mb-2">
                {automationStats.responseRate}%
              </div>
              <p className="text-sm text-gray-300">Success rate</p>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center">
                  <ClockIcon className="w-5 h-5 text-orange-400" />
                </div>
                <h3 className="text-lg font-semibold">Time Saved</h3>
              </div>
              <div className="text-3xl font-bold text-orange-400 mb-2">
                {automationStats.timeSaved}h
              </div>
              <p className="text-sm text-gray-300">This week</p>
            </div>
          </motion.div>

          {/* Automation Controls */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-card p-6 rounded-2xl border border-white/20 mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Automation Controls</h2>
              <motion.button
                onClick={() => setIsRunning(!isRunning)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                  isRunning
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'bg-green-500 hover:bg-green-600 text-white'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isRunning ? (
                  <>
                    <PauseIcon className="w-5 h-5" />
                    <span>Pause Automation</span>
                  </>
                ) : (
                  <>
                    <PlayIcon className="w-5 h-5" />
                    <span>Start Automation</span>
                  </>
                )}
              </motion.button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Automation Rules</h3>
                <div className="space-y-3">
                  {automationRules.map((rule, index) => (
                    <motion.div
                      key={rule.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-xl"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-semibold">{rule.name}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            rule.status === 'active' 
                              ? 'bg-green-500/20 text-green-300' 
                              : 'bg-yellow-500/20 text-yellow-300'
                          }`}>
                            {rule.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-300 mb-2">{rule.criteria}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span>{rule.applications} applications</span>
                          <span>{rule.matches} matches</span>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                        <Cog6ToothIcon className="w-5 h-5 text-gray-400" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: 20 }}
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
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="glass-card p-6 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <Cog6ToothIcon className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold">Settings</h3>
              </div>
              <p className="text-gray-300 mb-4">Configure your automation preferences</p>
              <motion.button
                className="w-full bg-blue-500/20 text-blue-300 py-2 rounded-xl hover:bg-blue-500/30 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Configure Rules
              </motion.button>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <ChartBarIcon className="w-5 h-5 text-green-400" />
                </div>
                <h3 className="text-lg font-semibold">Analytics</h3>
              </div>
              <p className="text-gray-300 mb-4">View detailed performance metrics</p>
              <motion.button
                className="w-full bg-green-500/20 text-green-300 py-2 rounded-xl hover:bg-green-500/30 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Analytics
              </motion.button>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <LightBulbIcon className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold">Optimize</h3>
              </div>
              <p className="text-gray-300 mb-4">Improve your automation strategy</p>
              <motion.button
                className="w-full bg-purple-500/20 text-purple-300 py-2 rounded-xl hover:bg-purple-500/30 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Optimize Now
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}


