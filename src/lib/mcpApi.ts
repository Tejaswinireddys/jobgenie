/**
 * MCP-Enhanced AI API Client
 * 
 * Provides client-side access to MCP-powered AI features
 */

import { apiClient } from './api';

export interface IntelligentSearchRequest {
  query: string;
  location?: string;
  preferences?: Record<string, any>;
}

export interface IntelligentSearchResponse {
  success: boolean;
  data: {
    searchSuggestions: string[];
    recommendedCompanies: string[];
    relatedJobTitles: string[];
    locationSuggestions: string[];
    searchTips: string[];
  };
  jobs: any[];
  insights: {
    provider: string;
    confidence: string;
    processingTime?: number;
  };
  searchQuery: string;
}

export interface DashboardInsightsResponse {
  success: boolean;
  data: {
    searchPerformance: {
      score: number;
      summary: string;
    };
    applicationPatterns: string[];
    recommendedActions: string[];
    marketInsights: string[];
    motivation: string;
  };
  dashboardData: {
    userId: string;
    profile: any;
    recentApplications: any[];
    recommendations: any;
    generatedAt: string;
  };
  insights: {
    provider: string;
    confidence: string;
  };
}

export interface ResumeOptimizationRequest {
  resumeId: string;
  jobId: string;
}

export interface ResumeOptimizationResponse {
  success: boolean;
  data: {
    overallScore: number;
    criticalImprovements: string[];
    skillsToAdd: string[];
    keywordsToInclude: string[];
    sectionRecommendations: Record<string, string>;
    atsOptimization: string[];
  };
  matchAnalysis: any;
  insights: {
    provider: string;
    confidence: string;
  };
}

export interface InterviewPrepRequest {
  jobId: string;
}

export interface InterviewPrepResponse {
  success: boolean;
  data: {
    commonQuestions: string[];
    behavioralQuestions: string[];
    technicalQuestions: string[];
    questionsToAsk: string[];
    companyTalkingPoints: string[];
    achievementsToHighlight: string[];
    preparationTips: string[];
  };
  jobDetails: any;
  insights: {
    provider: string;
    confidence: string;
  };
}

export interface CareerAdviceRequest {
  question: string;
  context?: string;
}

export interface CareerAdviceResponse {
  success: boolean;
  advice: string;
  insights: {
    provider: string;
    confidence: string;
    processingTime?: number;
  };
}

export interface CompanyResearchRequest {
  company: string;
}

export interface CompanyResearchResponse {
  success: boolean;
  research: string;
  companyData: Record<string, any>;
  insights: {
    provider: string;
    confidence: string;
  };
}

export interface MCPStatusResponse {
  success: boolean;
  data: {
    enabled: boolean;
    server: string;
    features: {
      intelligentSearch: boolean;
      resumeOptimization: boolean;
      interviewPrep: boolean;
      dashboardInsights: boolean;
      careerAdvice: boolean;
    };
  };
  message: string;
}

/**
 * MCP-Enhanced AI API Client
 */
export class MCPApiClient {
  private baseURL = '/api/ai-enhanced';

  /**
   * Check MCP service status and available features
   */
  async checkStatus(): Promise<MCPStatusResponse> {
    const response = await apiClient.get(`${this.baseURL}/mcp-status`);
    return response.data;
  }

  /**
   * Perform intelligent job search with AI suggestions
   */
  async intelligentSearch(request: IntelligentSearchRequest): Promise<IntelligentSearchResponse> {
    const response = await apiClient.post(`${this.baseURL}/intelligent-search`, request);
    return response.data;
  }

  /**
   * Get AI-powered dashboard insights
   */
  async getDashboardInsights(): Promise<DashboardInsightsResponse> {
    const response = await apiClient.get(`${this.baseURL}/dashboard-insights`);
    return response.data;
  }

  /**
   * Optimize resume for specific job
   */
  async optimizeResume(request: ResumeOptimizationRequest): Promise<ResumeOptimizationResponse> {
    const response = await apiClient.post(`${this.baseURL}/optimize-resume`, request);
    return response.data;
  }

  /**
   * Generate interview preparation materials
   */
  async getInterviewPrep(request: InterviewPrepRequest): Promise<InterviewPrepResponse> {
    const response = await apiClient.post(`${this.baseURL}/interview-prep`, request);
    return response.data;
  }

  /**
   * Get personalized career advice
   */
  async getCareerAdvice(request: CareerAdviceRequest): Promise<CareerAdviceResponse> {
    const response = await apiClient.post(`${this.baseURL}/career-advice`, request);
    return response.data;
  }

  /**
   * Research company information
   */
  async researchCompany(request: CompanyResearchRequest): Promise<CompanyResearchResponse> {
    const response = await apiClient.post(`${this.baseURL}/company-research`, request);
    return response.data;
  }
}

export const mcpApiClient = new MCPApiClient();