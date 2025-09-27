import React from 'react';
import {
  DocumentTextIcon,
  StarIcon,
  BriefcaseIcon,
  ChartBarIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  ClockIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

interface Application {
  id: string;
  status: string;
  applied_at: string;
}

interface Job {
  id: string;
  title: string;
  posted_at: string;
}

interface DashboardStatsProps {
  applications: Application[];
  jobs: Job[];
  className?: string;
}

export default function DashboardStats({ applications, jobs, className = '' }: DashboardStatsProps) {
  // Calculate derived stats
  const totalApplications = applications.length;
  const interviewCount = applications.filter(app => app.status === 'interview').length;
  const acceptedCount = applications.filter(app => app.status === 'accepted').length;
  const responseRate = totalApplications > 0 ? Math.round((interviewCount / totalApplications) * 100) : 0;
  
  // Calculate trends (mock data - in real app, compare with previous period)
  const applicationTrend = totalApplications > 0 ? '+12%' : '0%';
  const interviewTrend = interviewCount > 0 ? '+25%' : '0%';
  const jobsTrend = 'Updated';
  const responseTrend = responseRate > 0 ? '+5%' : '0%';

  const stats = [
    {
      name: 'Total Applications',
      value: totalApplications.toString(),
      change: applicationTrend,
      changeType: totalApplications > 0 ? 'positive' : 'neutral',
      icon: DocumentTextIcon,
      subtext: 'this month',
      description: 'Total job applications submitted'
    },
    {
      name: 'Interview Invites',
      value: interviewCount.toString(),
      change: interviewTrend,
      changeType: interviewCount > 0 ? 'positive' : 'neutral',
      icon: StarIcon,
      subtext: 'pending',
      description: 'Interview opportunities received'
    },
    {
      name: 'Available Jobs',
      value: jobs.length.toString(),
      change: jobsTrend,
      changeType: 'neutral',
      icon: BriefcaseIcon,
      subtext: 'new today',
      description: 'Current job opportunities'
    },
    {
      name: 'Response Rate',
      value: `${responseRate}%`,
      change: responseTrend,
      changeType: responseRate > 10 ? 'positive' : responseRate > 0 ? 'neutral' : 'neutral',
      icon: ChartBarIcon,
      subtext: 'vs last month',
      description: 'Application to interview ratio'
    }
  ];

  const getChangeIcon = (changeType: string) => {
    if (changeType === 'positive') return TrendingUpIcon;
    if (changeType === 'negative') return TrendingDownIcon;
    return ClockIcon;
  };

  const getIconBgColor = (changeType: string) => {
    switch (changeType) {
      case 'positive': return 'bg-green-100';
      case 'negative': return 'bg-red-100';
      default: return 'bg-blue-100';
    }
  };

  const getIconColor = (changeType: string) => {
    switch (changeType) {
      case 'positive': return 'text-green-600';
      case 'negative': return 'text-red-600';
      default: return 'text-blue-600';
    }
  };

  const getChangeColor = (changeType: string) => {
    switch (changeType) {
      case 'positive': return 'text-green-600';
      case 'negative': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${className}`}>
      {stats.map((stat, index) => {
        const ChangeIcon = getChangeIcon(stat.changeType);
        
        return (
          <div
            key={stat.name}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <div 
                    className="group relative"
                    title={stat.description}
                  >
                    <div className="w-3 h-3 rounded-full bg-gray-200 flex items-center justify-center cursor-help">
                      <span className="text-xs text-gray-500">?</span>
                    </div>
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <ChangeIcon className={`w-3 h-3 ${getChangeColor(stat.changeType)}`} />
                    <span className={`text-sm font-medium ${getChangeColor(stat.changeType)}`}>
                      {stat.change}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{stat.subtext}</span>
                </div>
              </div>
              <div className={`p-3 rounded-xl ${getIconBgColor(stat.changeType)}`}>
                <stat.icon className={`w-6 h-6 ${getIconColor(stat.changeType)}`} />
              </div>
            </div>
            
            {/* Progress bar for visual enhancement */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                <span>Progress</span>
                <span>{stat.changeType === 'positive' ? 'Growing' : stat.changeType === 'negative' ? 'Declining' : 'Stable'}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div 
                  className={`h-1.5 rounded-full transition-all duration-700 ${
                    stat.changeType === 'positive' ? 'bg-green-500' : 
                    stat.changeType === 'negative' ? 'bg-red-500' : 'bg-blue-500'
                  }`}
                  style={{ 
                    width: stat.changeType === 'positive' ? '75%' : 
                           stat.changeType === 'negative' ? '25%' : '50%' 
                  }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}