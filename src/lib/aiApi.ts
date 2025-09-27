import api from './api';

export interface AIResponse {
  success: boolean;
  content?: string;
  provider?: string;
  model?: string;
  usage?: any;
  error?: string;
}

export interface JobMatch {
  id: string;
  job_id: string;
  user_id: string;
  match_score: number;
  matching_skills: string[];
  missing_skills: string[];
  reasons: string[];
  ai_analysis?: string;
  job: {
    title: string;
    company_name: string;
    location: string;
    description: string;
    salary_min?: number;
    salary_max?: number;
    source_url?: string;
  };
  created_at: string;
}

class AIService {
  // Check AI service health
  async checkHealth() {
    try {
      const response = await api.request<{ data: any }>({ method: 'GET', url: '/ai/health' });
      return response;
    } catch (error) {
      console.error('AI health check failed:', error);
      throw error;
    }
  }

  // Resume optimization
  async optimizeResume(resumeContent: string, jobDescription?: string, userProfile?: any): Promise<AIResponse> {
    try {
      const response = await api.request<any>({ method: 'POST', url: '/ai/resume/optimize', data: {
        resume_content: resumeContent,
        job_description: jobDescription,
        user_profile: userProfile
      }});
      return response.data;
    } catch (error: any) {
      console.error('Resume optimization failed:', error);
      return {
        success: false,
        error: error.response?.data?.error || error.message
      };
    }
  }

  // Cover letter generation
  async generateCoverLetter(jobDescription: string, companyName?: string): Promise<AIResponse> {
    try {
      const response = await api.request<any>({ method: 'POST', url: '/ai/cover-letter/generate', data: {
        job_description: jobDescription,
        company_name: companyName
      }});
      return response.data;
    } catch (error: any) {
      console.error('Cover letter generation failed:', error);
      return {
        success: false,
        error: error.response?.data?.error || error.message
      };
    }
  }

  // Job match analysis
  async analyzeJobMatch(jobDescription: string): Promise<AIResponse> {
    try {
      const response = await api.request<any>({ method: 'POST', url: '/ai/job/analyze-match', data: {
        job_description: jobDescription
      }});
      return response.data;
    } catch (error: any) {
      console.error('Job match analysis failed:', error);
      return {
        success: false,
        error: error.response?.data?.error || error.message
      };
    }
  }

  // Interview questions generation
  async generateInterviewQuestions(jobDescription: string, difficulty: 'easy' | 'medium' | 'hard' = 'medium'): Promise<AIResponse> {
    try {
      const response = await api.request<any>({ method: 'POST', url: '/ai/interview/questions', data: {
        job_description: jobDescription,
        difficulty
      }});
      return response.data;
    } catch (error: any) {
      console.error('Interview questions generation failed:', error);
      return {
        success: false,
        error: error.response?.data?.error || error.message
      };
    }
  }

  // Salary negotiation analysis
  async analyzeSalaryNegotiation(jobOffer: any, marketData?: string): Promise<AIResponse> {
    try {
      const response = await api.request<any>({ method: 'POST', url: '/ai/salary/analyze', data: {
        job_offer: jobOffer,
        market_data: marketData
      }});
      return response.data;
    } catch (error: any) {
      console.error('Salary analysis failed:', error);
      return {
        success: false,
        error: error.response?.data?.error || error.message
      };
    }
  }

  // Extract job requirements
  async extractJobRequirements(jobDescription: string): Promise<AIResponse> {
    try {
      const response = await api.request<any>({ method: 'POST', url: '/ai/job/extract-requirements', data: {
        job_description: jobDescription
      }});
      return response.data;
    } catch (error: any) {
      console.error('Job requirements extraction failed:', error);
      return {
        success: false,
        error: error.response?.data?.error || error.message
      };
    }
  }

  // Smart job matching
  async runSmartJobMatching(options?: any): Promise<{ success: boolean; matches: JobMatch[]; total_analyzed: number; matches_found: number; error?: string; }> {
    try {
      const response = await api.request<any>({ method: 'POST', url: '/jobs/smart-matching', data: options || {} });
      return {
        success: response.success || true,
        matches: response.data?.matches || response.matches || [],
        total_analyzed: response.data?.total_analyzed || 0,
        matches_found: response.data?.matches_found || response.data?.matches?.length || 0,
      };
    } catch (error: any) {
      console.error('Smart job matching failed:', error);
      return {
        success: false,
        matches: [],
        total_analyzed: 0,
        matches_found: 0,
        error: error.response?.data?.error || error.message
      };
    }
  }

  // Get job matches
  async getJobMatches(limit: number = 20): Promise<JobMatch[]> {
    try {
      const response = await api.request<any>({ method: 'GET', url: `/jobs/matches?limit=${limit}` });
      return response.data || [];
    } catch (error: any) {
      console.error('Get job matches failed:', error);
      return [];
    }
  }

  // Skill gap analysis
  async analyzeSkillGap(targetRole: string, targetCompany?: string): Promise<AIResponse> {
    try {
      const response = await api.request<any>({ method: 'POST', url: '/ai/skills/gap-analysis', data: {
        target_role: targetRole,
        target_company: targetCompany
      }});
      return response.data;
    } catch (error: any) {
      console.error('Skill gap analysis failed:', error);
      return {
        success: false,
        error: error.response?.data?.error || error.message
      };
    }
  }

  // Career path analysis
  async analyzeCareerPath(careerGoals: string, timeline?: string): Promise<AIResponse> {
    try {
      const response = await api.request<any>({ method: 'POST', url: '/ai/career/path-analysis', data: {
        career_goals: careerGoals,
        timeline: timeline
      }});
      return response.data;
    } catch (error: any) {
      console.error('Career path analysis failed:', error);
      return {
        success: false,
        error: error.response?.data?.error || error.message
      };
    }
  }

  // Utility method to check if AI is available
  async isAIAvailable(): Promise<boolean> {
    try {
      const health = await this.checkHealth();
      return (health as any)?.data?.is_available || (health as any)?.is_available || false;
    } catch (error) {
      return false;
    }
  }

  // Get available AI providers
  async getAvailableProviders(): Promise<string[]> {
    try {
      const health = await this.checkHealth();
      return (health as any)?.data?.available_providers || (health as any)?.available_providers || [];
    } catch (error) {
      return [];
    }
  }
}

export const aiService = new AIService();
export default aiService;