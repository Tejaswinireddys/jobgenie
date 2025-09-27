import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  SparklesIcon,
  TrendingUpIcon,
  ClockIcon,
  StarIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  AcademicCapIcon,
  ChartBarIcon,
  LightBulbIcon,
  FireIcon,
  EyeIcon,
  ArrowRightIcon,
  BookmarkIcon,
  UserCircleIcon,
  BellIcon,
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
} from '@heroicons/react/24/outline';

interface User {
  id: string;
  firstName: string;
  lastName?: string;
  email: string;
  profile?: {
    skills?: string[];
    experience_level?: string;
    preferred_locations?: string[];
    salary_expectations?: { min: number; max: number };
  };
}

interface Application {
  id: string;
  job_title: string;
  company_name: string;
  status: string;
  applied_at: string;
}

interface JobRecommendation {
  id: string;
  title: string;
  company_name: string;
  location: string;
  match_score: number;
  reasons: string[];
  posted_at: string;
}

interface Activity {
  id: string;
  type: 'application' | 'view' | 'save' | 'search';
  title: string;
  description: string;
  timestamp: string;
  metadata?: any;
}

interface PersonalizedDashboardProps {
  user: User;
  applications: Application[];
  recommendations: JobRecommendation[];
  recentActivity: Activity[];
  savedJobs: any[];
  onAction: (actionType: string, data?: any) => void;
  className?: string;
}

export default function PersonalizedDashboard({
  user,
  applications,
  recommendations,
  recentActivity,
  savedJobs,
  onAction,
  className = '',
}: PersonalizedDashboardProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const getTimeOfDay = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'morning';
    if (hour < 17) return 'afternoon';
    return 'evening';
  };

  const getPersonalizedGreeting = () => {
    const timeOfDay = getTimeOfDay();
    const greetings = {
      morning: ['Good morning', 'Rise and shine', 'Start strong'],
      afternoon: ['Good afternoon', 'Keep going', 'Afternoon momentum'],
      evening: ['Good evening', 'Evening progress', 'Wrapping up strong'],
    };
    
    const timeGreetings = greetings[timeOfDay];
    const greeting = timeGreetings[Math.floor(Math.random() * timeGreetings.length)];
    
    if (applications.length === 0) {
      return `${greeting}, ${user.firstName}! Ready to find your dream job? Let's start with personalized recommendations.`;
    }
    
    const pendingApplications = applications.filter(app => 
      ['submitted', 'under_review'].includes(app.status)
    ).length;
    
    if (recommendations.length > 0) {
      return `${greeting}, ${user.firstName}! You have ${recommendations.length} new job recommendations based on your profile.`;
    }
    
    if (pendingApplications > 0) {
      return `${greeting}, ${user.firstName}! You have ${pendingApplications} applications in progress. Keep up the momentum!`;
    }
    
    return `${greeting}, ${user.firstName}! You've applied to ${applications.length} jobs. Let's find more opportunities that match your goals.`;
  };

  const getPersonalizedActions = () => {
    const baseActions = [
      {
        label: 'Smart Job Match',
        icon: SparklesIcon,
        onClick: () => onAction('smart_match'),
        description: 'AI-powered job recommendations',
        color: 'from-blue-600 to-purple-600',
      },
    ];

    if (applications.length === 0) {
      return [
        {
          label: 'Upload Resume',
          icon: DocumentTextIcon,
          onClick: () => onAction('upload_resume'),
          description: 'Get started with your profile',
          color: 'from-green-600 to-blue-600',
        },
        ...baseActions,
        {
          label: 'Set Preferences',
          icon: AdjustmentsHorizontalIcon,
          onClick: () => onAction('preferences'),
          description: 'Customize your job search',
          color: 'from-purple-600 to-pink-600',
        },
      ];
    }

    if (recommendations.length > 0) {
      return [
        {
          label: 'View Recommendations',
          icon: StarIcon,
          onClick: () => onAction('view_recommendations'),
          description: `${recommendations.length} new matches`,
          color: 'from-yellow-500 to-orange-600',
        },
        ...baseActions,
        {
          label: 'Application Status',
          icon: ChartBarIcon,
          onClick: () => onAction('applications'),
          description: 'Track your progress',
          color: 'from-indigo-600 to-purple-600',
        },
      ];
    }

    return [
      ...baseActions,
      {
        label: 'Browse Jobs',
        icon: BriefcaseIcon,
        onClick: () => onAction('browse'),
        description: 'Discover new opportunities',
        color: 'from-teal-600 to-green-600',
      },
      {
        label: 'Job Alerts',
        icon: BellIcon,
        onClick: () => onAction('alerts'),
        description: 'Never miss a great job',
        color: 'from-red-600 to-pink-600',
      },
    ];
  };

  const getMotivationalInsight = () => {
    const insights = [
      "Job seekers who apply within 24 hours are 3x more likely to get interviews.",
      "Companies are actively hiring - your next opportunity is waiting!",
      "Tailored applications have 40% higher response rates.",
      "The best time to apply is Tuesday-Thursday, 10 AM - 2 PM.",
      "Following up after 1 week shows genuine interest to employers.",
    ];
    
    return insights[Math.floor(Math.random() * insights.length)];
  };

  const personalizedActions = getPersonalizedActions();

  return (
    <div className={`space-y-8 ${className}`}>
      {/* Personalized Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 rounded-2xl p-8 text-white relative overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full transform translate-x-32 -translate-y-32" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {getPersonalizedGreeting()}
              </h1>
              <p className="text-blue-100 text-sm">
                {currentTime.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <UserCircleIcon className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {personalizedActions.map((action, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={action.onClick}
                className={`group relative p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-200 text-left overflow-hidden`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${action.color} opacity-0 group-hover:opacity-20 transition-opacity duration-200`} />
                <div className="relative z-10">
                  <div className="flex items-center space-x-3 mb-2">
                    <action.icon className="w-6 h-6 text-white" />
                    <span className="font-semibold text-white">{action.label}</span>
                  </div>
                  <p className="text-blue-100 text-sm">{action.description}</p>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Motivational Insight */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20"
          >
            <div className="flex items-start space-x-3">
              <LightBulbIcon className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-white mb-1">💡 Pro Tip</h3>
                <p className="text-blue-100 text-sm">{getMotivationalInsight()}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* AI Recommendations Section */}
      {recommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center">
                <StarIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">AI Job Recommendations</h2>
                <p className="text-gray-600 text-sm">Personalized matches based on your profile</p>
              </div>
            </div>
            <button
              onClick={() => onAction('view_all_recommendations')}
              className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center space-x-1"
            >
              <span>View All</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.slice(0, 4).map((rec, index) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all duration-200 cursor-pointer group"
                onClick={() => onAction('view_job', rec)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                      {rec.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{rec.company_name}</p>
                    <p className="text-gray-500 text-xs">{rec.location}</p>
                  </div>
                  <div className="flex items-center space-x-1 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                    <span>{rec.match_score}%</span>
                    <span>match</span>
                  </div>
                </div>
                <div className="space-y-1">
                  {rec.reasons.slice(0, 2).map((reason, i) => (
                    <div key={i} className="flex items-center space-x-2 text-xs text-gray-600">
                      <div className="w-1 h-1 bg-blue-500 rounded-full" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Recent Activity & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <ClockIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
                <p className="text-gray-600 text-sm">Your job search timeline</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {recentActivity.length > 0 ? (
              recentActivity.slice(0, 5).map((activity, index) => {
                const getActivityIcon = (type: string) => {
                  switch (type) {
                    case 'application': return DocumentTextIcon;
                    case 'view': return EyeIcon;
                    case 'save': return BookmarkIcon;
                    case 'search': return MagnifyingGlassIcon;
                    default: return BriefcaseIcon;
                  }
                };

                const getActivityColor = (type: string) => {
                  switch (type) {
                    case 'application': return 'text-green-600 bg-green-100';
                    case 'view': return 'text-blue-600 bg-blue-100';
                    case 'save': return 'text-yellow-600 bg-yellow-100';
                    case 'search': return 'text-purple-600 bg-purple-100';
                    default: return 'text-gray-600 bg-gray-100';
                  }
                };

                const Icon = getActivityIcon(activity.type);
                const colorClass = getActivityColor(activity.type);

                return (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${colorClass}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-xs text-gray-600">{activity.description}</p>
                    </div>
                    <span className="text-xs text-gray-500">
                      {new Date(activity.timestamp).toLocaleDateString()}
                    </span>
                  </motion.div>
                );
              })
            ) : (
              <div className="text-center py-8">
                <ClockIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600 text-sm">No recent activity</p>
                <button
                  onClick={() => onAction('browse')}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-2"
                >
                  Start browsing jobs
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Quick Stats & Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          {/* Application Progress */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg flex items-center justify-center">
                <TrendingUpIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Progress This Week</h3>
                <p className="text-gray-600 text-sm">Keep the momentum going!</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Applications sent</span>
                <span className="font-bold text-gray-900">
                  {applications.filter(app => {
                    const weekAgo = new Date();
                    weekAgo.setDate(weekAgo.getDate() - 7);
                    return new Date(app.applied_at) > weekAgo;
                  }).length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Jobs viewed</span>
                <span className="font-bold text-gray-900">
                  {recentActivity.filter(a => a.type === 'view').length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Jobs saved</span>
                <span className="font-bold text-gray-900">{savedJobs.length}</span>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
            <div className="flex items-center space-x-3 mb-4">
              <FireIcon className="w-6 h-6 text-orange-600" />
              <h3 className="text-lg font-bold text-gray-900">Suggested Next Steps</h3>
            </div>

            <div className="space-y-3">
              {applications.length === 0 ? (
                <>
                  <button
                    onClick={() => onAction('upload_resume')}
                    className="w-full text-left p-3 bg-white rounded-lg border border-blue-200 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <DocumentTextIcon className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-gray-900">Upload your resume</p>
                        <p className="text-sm text-gray-600">Get AI-powered job matches</p>
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => onAction('set_preferences')}
                    className="w-full text-left p-3 bg-white rounded-lg border border-purple-200 hover:border-purple-300 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <AdjustmentsHorizontalIcon className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="font-medium text-gray-900">Set job preferences</p>
                        <p className="text-sm text-gray-600">Customize your job search</p>
                      </div>
                    </div>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => onAction('check_applications')}
                    className="w-full text-left p-3 bg-white rounded-lg border border-green-200 hover:border-green-300 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <ChartBarIcon className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-gray-900">Check application status</p>
                        <p className="text-sm text-gray-600">Follow up on pending applications</p>
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => onAction('skill_assessment')}
                    className="w-full text-left p-3 bg-white rounded-lg border border-orange-200 hover:border-orange-300 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <AcademicCapIcon className="w-5 h-5 text-orange-600" />
                      <div>
                        <p className="font-medium text-gray-900">Take skill assessment</p>
                        <p className="text-sm text-gray-600">Improve your job matches</p>
                      </div>
                    </div>
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}