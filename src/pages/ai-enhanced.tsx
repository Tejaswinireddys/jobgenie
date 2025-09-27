/**
 * MCP-Enhanced AI Features Page
 * 
 * Comprehensive page showcasing all MCP-powered AI features
 */

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/layout/Layout';
import SEO from '../components/ui/SEO';
import { useAuth } from '../hooks/useAuth';
import MCPEnhancedSearch from '../components/ai/MCPEnhancedSearch';
import DashboardInsightsWidget from '../components/ai/DashboardInsightsWidget';
import ResumeOptimizationTool from '../components/ai/ResumeOptimizationTool';
import InterviewPrepTool from '../components/ai/InterviewPrepTool';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { 
  Sparkles, 
  Search, 
  BarChart3, 
  FileText, 
  MessageSquare,
  Zap,
  CheckCircle,
  ArrowRight,
  Brain,
  Target,
  TrendingUp
} from 'lucide-react';
import { mcpApiClient } from '../lib/mcpApi';

type ActiveFeature = 'search' | 'insights' | 'resume' | 'interview' | 'overview';

const AIEnhancedPage = () => {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [activeFeature, setActiveFeature] = useState<ActiveFeature>('overview');
  const [mcpStatus, setMcpStatus] = useState<any>(null);
  const [statusLoading, setStatusLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login?redirect=/ai-enhanced');
      return;
    }

    if (user) {
      checkMCPStatus();
    }
  }, [user, authLoading, router]);

  const checkMCPStatus = async () => {
    try {
      const status = await mcpApiClient.checkStatus();
      setMcpStatus(status);
    } catch (error) {
      console.error('Failed to check MCP status:', error);
    } finally {
      setStatusLoading(false);
    }
  };

  const features = [
    {
      id: 'search' as ActiveFeature,
      icon: Search,
      title: 'Intelligent Job Search',
      description: 'AI-powered job search with contextual recommendations and smart suggestions',
      enabled: mcpStatus?.data?.features?.intelligentSearch,
      color: 'purple'
    },
    {
      id: 'insights' as ActiveFeature,
      icon: BarChart3,
      title: 'Dashboard Insights',
      description: 'Personalized analytics and recommendations for your job search performance',
      enabled: mcpStatus?.data?.features?.dashboardInsights,
      color: 'blue'
    },
    {
      id: 'resume' as ActiveFeature,
      icon: FileText,
      title: 'Resume Optimization',
      description: 'AI-powered resume analysis and optimization for specific job applications',
      enabled: mcpStatus?.data?.features?.resumeOptimization,
      color: 'green'
    },
    {
      id: 'interview' as ActiveFeature,
      icon: MessageSquare,
      title: 'Interview Preparation',
      description: 'Comprehensive interview prep with company insights and practice questions',
      enabled: mcpStatus?.data?.features?.interviewPrep,
      color: 'orange'
    }
  ];

  if (authLoading || statusLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </Layout>
    );
  }

  if (!user) {
    return null;
  }

  const getColorClasses = (color: string) => {
    const colors = {
      purple: 'bg-purple-100 text-purple-600 border-purple-200 hover:bg-purple-50',
      blue: 'bg-blue-100 text-blue-600 border-blue-200 hover:bg-blue-50',
      green: 'bg-green-100 text-green-600 border-green-200 hover:bg-green-50',
      orange: 'bg-orange-100 text-orange-600 border-orange-200 hover:bg-orange-50'
    };
    return colors[color as keyof typeof colors] || colors.purple;
  };

  return (
    <Layout>
      <SEO 
        title="AI-Enhanced Features - JobGenie"
        description="Leverage advanced AI capabilities with contextual job search, resume optimization, and intelligent insights."
      />

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="p-3 bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl">
                  <Brain className="w-8 h-8 text-purple-600" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">AI-Enhanced Features</h1>
              </div>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Experience the power of AI with contextual job search, personalized insights, and intelligent recommendations
              </p>

              {/* MCP Status */}
              <div className="mt-6">
                {mcpStatus && (
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                    mcpStatus.data.enabled 
                      ? 'bg-green-100 text-green-800 border border-green-200'
                      : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${
                      mcpStatus.data.enabled ? 'bg-green-500' : 'bg-yellow-500'
                    }`} />
                    {mcpStatus.data.enabled ? 'Enhanced AI Active' : 'Limited Features Available'}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Overview or Feature Content */}
          {activeFeature === 'overview' ? (
            <div className="space-y-8">
              {/* Features Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.id}
                      onClick={() => setActiveFeature(feature.id)}
                      className={`relative bg-white rounded-lg border-2 p-6 cursor-pointer transition-all duration-200 hover:shadow-lg ${
                        feature.enabled 
                          ? 'border-gray-200 hover:border-gray-300' 
                          : 'border-gray-100 opacity-60'
                      }`}
                    >
                      <div className={`p-3 rounded-lg border w-fit mb-4 ${getColorClasses(feature.color)}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {feature.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {feature.enabled ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                          )}
                          <span className={`text-sm ${
                            feature.enabled ? 'text-green-600' : 'text-gray-500'
                          }`}>
                            {feature.enabled ? 'Available' : 'Limited'}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-400" />
                      </div>

                      {!feature.enabled && (
                        <div className="absolute inset-0 bg-gray-50 bg-opacity-75 rounded-lg" />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Benefits Section */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Why Choose AI-Enhanced Features?
                </h2>
                
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="p-4 bg-purple-100 rounded-full w-fit mx-auto mb-4">
                      <Target className="w-8 h-8 text-purple-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Personalized Experience</h3>
                    <p className="text-gray-600">
                      AI learns from your job search behavior to provide increasingly relevant recommendations
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="p-4 bg-blue-100 rounded-full w-fit mx-auto mb-4">
                      <Zap className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Save Time</h3>
                    <p className="text-gray-600">
                      Automated insights and optimizations help you focus on the most promising opportunities
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="p-4 bg-green-100 rounded-full w-fit mx-auto mb-4">
                      <TrendingUp className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Better Results</h3>
                    <p className="text-gray-600">
                      Data-driven optimization leads to higher application success rates and better job matches
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Start */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200 p-8">
                <div className="text-center">
                  <Sparkles className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
                  <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                    Choose a feature above to begin leveraging AI for your job search success
                  </p>
                  <button
                    onClick={() => setActiveFeature('search')}
                    className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors inline-flex items-center gap-2"
                  >
                    <Search className="w-5 h-5" />
                    Start with AI Search
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              {/* Feature Navigation */}
              <div className="mb-8">
                <div className="flex flex-wrap gap-2 bg-white rounded-lg p-2 border border-gray-200">
                  <button
                    onClick={() => setActiveFeature('overview')}
                    className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    ← Back to Overview
                  </button>
                  {features.map((feature) => (
                    <button
                      key={feature.id}
                      onClick={() => setActiveFeature(feature.id)}
                      disabled={!feature.enabled}
                      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                        activeFeature === feature.id
                          ? 'bg-purple-100 text-purple-700'
                          : feature.enabled
                          ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                          : 'text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {feature.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Feature Content */}
              <div className="space-y-8">
                {activeFeature === 'search' && <MCPEnhancedSearch />}
                {activeFeature === 'insights' && <DashboardInsightsWidget />}
                {activeFeature === 'resume' && <ResumeOptimizationTool />}
                {activeFeature === 'interview' && <InterviewPrepTool />}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AIEnhancedPage;