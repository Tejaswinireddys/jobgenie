/**
 * MCP Dashboard Insights Widget
 * 
 * Displays AI-powered insights about user's job search performance
 */

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Target, 
  Lightbulb, 
  BarChart3, 
  RefreshCw, 
  Sparkles,
  AlertCircle,
  CheckCircle,
  Users,
  Briefcase,
  Calendar
} from 'lucide-react';
import { mcpApiClient, DashboardInsightsResponse } from '../../lib/mcpApi';

interface InsightsWidgetProps {
  className?: string;
}

export const DashboardInsightsWidget: React.FC<InsightsWidgetProps> = ({ className = '' }) => {
  const [insights, setInsights] = useState<DashboardInsightsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mcpEnabled, setMcpEnabled] = useState(false);

  useEffect(() => {
    checkMCPAndLoadInsights();
  }, []);

  const checkMCPAndLoadInsights = async () => {
    try {
      const status = await mcpApiClient.checkStatus();
      setMcpEnabled(status.data.enabled && status.data.features.dashboardInsights);
      
      if (status.data.enabled && status.data.features.dashboardInsights) {
        loadInsights();
      }
    } catch (error) {
      console.warn('MCP check failed:', error);
      setMcpEnabled(false);
    }
  };

  const loadInsights = async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await mcpApiClient.getDashboardInsights();
      setInsights(result);
    } catch (error: any) {
      console.error('Failed to load insights:', error);
      setError(error.response?.data?.message || 'Failed to load insights');
    } finally {
      setLoading(false);
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getPerformanceBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-50 border-green-200';
    if (score >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  if (!mcpEnabled) {
    return (
      <div className={`bg-gray-50 rounded-lg p-6 border border-gray-200 ${className}`}>
        <div className="text-center">
          <AlertCircle className="w-8 h-8 text-gray-400 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">AI Insights Unavailable</h3>
          <p className="text-gray-600 text-sm">
            Enhanced AI features are not available. Basic dashboard is active.
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className={`bg-white rounded-lg shadow-md p-6 border border-gray-200 ${className}`}>
        <div className="animate-pulse">
          <div className="flex items-center justify-between mb-6">
            <div className="h-6 bg-gray-200 rounded w-48"></div>
            <div className="w-8 h-8 bg-gray-200 rounded"></div>
          </div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`bg-white rounded-lg shadow-md p-6 border border-gray-200 ${className}`}>
        <div className="text-center">
          <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Unable to Load Insights</h3>
          <p className="text-gray-600 text-sm mb-4">{error}</p>
          <button
            onClick={loadInsights}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!insights) return null;

  return (
    <div className={`bg-white rounded-lg shadow-md border border-gray-200 ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Sparkles className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">AI Insights</h2>
              <p className="text-sm text-gray-600">Your personalized job search analysis</p>
            </div>
          </div>
          <button
            onClick={loadInsights}
            disabled={loading}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Performance Score */}
        <div className={`rounded-lg p-4 border ${getPerformanceBgColor(insights.data.searchPerformance.score)}`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-gray-600" />
              <h3 className="font-semibold text-gray-900">Search Performance</h3>
            </div>
            <div className={`text-2xl font-bold ${getPerformanceColor(insights.data.searchPerformance.score)}`}>
              {insights.data.searchPerformance.score}/100
            </div>
          </div>
          <p className="text-gray-700">{insights.data.searchPerformance.summary}</p>
        </div>

        {/* Quick Stats */}
        {insights.dashboardData && (
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
              <Briefcase className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-600">
                {insights.dashboardData.recentApplications?.length || 0}
              </div>
              <div className="text-sm text-gray-600">Applications</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
              <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">
                {insights.dashboardData.recommendations?.matches?.length || 0}
              </div>
              <div className="text-sm text-gray-600">Matches</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
              <Calendar className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-600">
                {insights.dashboardData.profile?.resumes?.length || 0}
              </div>
              <div className="text-sm text-gray-600">Resumes</div>
            </div>
          </div>
        )}

        {/* Application Patterns */}
        {insights.data.applicationPatterns.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Application Patterns
            </h3>
            <div className="space-y-2">
              {insights.data.applicationPatterns.map((pattern, index) => (
                <div key={index} className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700">{pattern}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommended Actions */}
        {insights.data.recommendedActions.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Target className="w-5 h-5" />
              Recommended Actions
            </h3>
            <div className="space-y-2">
              {insights.data.recommendedActions.map((action, index) => (
                <div key={index} className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <Target className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-blue-800">{action}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Market Insights */}
        {insights.data.marketInsights.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Lightbulb className="w-5 h-5" />
              Market Insights
            </h3>
            <div className="space-y-2">
              {insights.data.marketInsights.map((insight, index) => (
                <div key={index} className="flex items-start gap-2 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <Lightbulb className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-yellow-800">{insight}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Motivation Message */}
        {insights.data.motivation && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-100 rounded-full">
                <Sparkles className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Daily Motivation</h4>
                <p className="text-sm text-gray-700">{insights.data.motivation}</p>
              </div>
            </div>
          </div>
        )}

        {/* AI Provider Footer */}
        <div className="pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Powered by {insights.insights.provider} • 
            Confidence: {insights.insights.confidence} • 
            Updated {new Date(insights.dashboardData.generatedAt).toLocaleTimeString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardInsightsWidget;