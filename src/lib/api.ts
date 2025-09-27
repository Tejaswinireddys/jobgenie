import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import Cookies from 'js-cookie';
import { ApiResponse, PaginatedResponse } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: `${API_URL}/api`,
      timeout: 120000, // Increased to 2 minutes for AI auto-apply
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = Cookies.get('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor to handle errors
    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Clear invalid token
          Cookies.remove('auth_token');
          Cookies.remove('user');
          
          // Redirect to login if not already there
          if (typeof window !== 'undefined' && !window.location.pathname.includes('/auth')) {
            window.location.href = '/auth/login';
          }
        }
        
        return Promise.reject(error);
      }
    );
  }

  public async request<T>(config: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.request<T>(config);
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        error: 'Network error occurred',
        code: 'NETWORK_ERROR'
      };
    }
  }

  // Auth endpoints
  async login(credentials: { email: string; password: string }) {
    return this.request<ApiResponse<{ token: string; user: any }>>({
      method: 'POST',
      url: '/auth/login',
      data: credentials,
    });
  }

  async register(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
    preferences?: any;
  }) {
    return this.request<ApiResponse<{ token: string; user: any }>>({
      method: 'POST',
      url: '/auth/register',
      data: userData,
    });
  }

  async refreshToken() {
    return this.request<ApiResponse<{ token: string }>>({
      method: 'POST',
      url: '/auth/refresh',
    });
  }

  async getCurrentUser() {
    return this.request<ApiResponse<{ user: any }>>({
      method: 'GET',
      url: '/auth/me',
    });
  }

  // Location endpoints
  async searchLocations(query: string, limit = 10) {
    return this.request<{
      success: boolean;
      query: string;
      suggestions: Array<{
        display: string;
        value: string;
        country: string;
        type: 'exact' | 'starts' | 'contains';
      }>;
      count: number;
    }>({
      method: 'GET',
      url: `/locations/search?q=${encodeURIComponent(query)}&limit=${limit}`
    });
  }

  async getLocationVariants(location: string) {
    return this.request<{
      success: boolean;
      location: string;
      variants: string[];
      count: number;
    }>({
      method: 'GET',
      url: `/locations/variants?location=${encodeURIComponent(location)}`
    });
  }

  // Job endpoints
  async getRecentJobs(limit: number = 25) {
    return this.request<ApiResponse<any[]>>({
      method: 'GET',
      url: `/jobs?limit=${limit}`,
    });
  }

  async searchJobs(params: {
    search?: string;
    query?: string;
    location?: string;
    limit?: number;
    sources?: string[];
    job_type?: string[];
    experience_level?: string;
    salary_min?: number;
    salary_max?: number;
    remote_only?: boolean;
  }) {
    // Ensure we use 'query' parameter for backend compatibility
    const searchParams = {
      ...params,
      query: params.query || params.search, // Use query if available, fallback to search
    };
    delete searchParams.search; // Remove search parameter
    
    return this.request<ApiResponse<any[]>>({
      method: 'POST',
      url: '/jobs/search',
      data: searchParams,
    });
  }

  async getJobMatches(params: {
    limit?: number;
    offset?: number;
    min_score?: number;
  } = {}) {
    return this.request<PaginatedResponse<any>>({
      method: 'GET',
      url: '/jobs/matches',
      params,
    });
  }

  async runJobMatching() {
    return this.request<ApiResponse>({
      method: 'POST',
      url: '/jobs/match',
    });
  }

  async getJobById(jobId: string) {
    return this.request<ApiResponse<any>>({
      method: 'GET',
      url: `/jobs/${jobId}`,
    });
  }

  async applyToJob(jobId: string, data: {
    useAI?: boolean;
    resumeId?: string;
    coverLetter?: string;
    notes?: string;
  }) {
    return this.request<ApiResponse<any>>({
      method: 'POST',
      url: `/jobs/${jobId}/apply`,
      data,
    });
  }

  // Application endpoints
  async createApplication(data: {
    jobId: string;
    resumeId?: string;
    coverLetter?: string;
    generateCoverLetter?: boolean;
    notes?: string;
    status?: string;
  }) {
    return this.request<ApiResponse<any>>({
      method: 'POST',
      url: '/applications',
      data,
    });
  }

  async automatedApply(jobId: string, options: {
    attemptAutomation?: boolean;
    generateResume?: boolean;
  } = {}) {
    return this.request<ApiResponse<any>>({
      method: 'POST',
      url: `/automation/apply/${jobId}`,
      data: options,
      timeout: 180000, // 3 minutes for AI auto-apply
    });
  }

  async getApplications(params: {
    status?: string;
    limit?: number;
    offset?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    search?: string;
  } = {}) {
    return this.request<PaginatedResponse<any>>({
      method: 'GET',
      url: '/applications',
      params,
    });
  }

  async getApplicationById(applicationId: string) {
    return this.request<ApiResponse<any>>({
      method: 'GET',
      url: `/applications/${applicationId}`,
    });
  }

  async updateApplicationStatus(applicationId: string, status: string, notes?: string) {
    return this.request<ApiResponse<any>>({
      method: 'PUT',
      url: `/applications/${applicationId}/status`,
      data: { status, notes },
    });
  }

  async submitApplication(applicationId: string) {
    return this.request<ApiResponse<any>>({
      method: 'POST',
      url: `/applications/${applicationId}/submit`,
    });
  }

  async scheduleInterview(applicationId: string, data: {
    date: string;
    time: string;
    type?: string;
    location?: string;
    interviewer?: string;
    notes?: string;
  }) {
    return this.request<ApiResponse<any>>({
      method: 'POST',
      url: `/applications/${applicationId}/interview`,
      data,
    });
  }

  // Resume endpoints
  async createMasterResume(resumeData: any) {
    return this.request<ApiResponse<any>>({
      method: 'POST',
      url: '/resumes/master',
      data: { resumeData },
    });
  }

  async getResumes(params: {
    includeMaster?: boolean;
    limit?: number;
    offset?: number;
  } = {}) {
    return this.request<PaginatedResponse<any>>({
      method: 'GET',
      url: '/resumes',
      params,
    });
  }

  async uploadResume(file: File) {
    const formData = new FormData();
    formData.append('resume', file);

    return this.request<ApiResponse<any>>({
      method: 'POST',
      url: '/resumes/upload',
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }

  async generateResume(jobId: string, templateId = 'default') {
    return this.request<ApiResponse<any>>({
      method: 'POST',
      url: '/resumes/generate',
      data: { jobId, templateId },
    });
  }

  async getResumeById(resumeId: string) {
    return this.request<ApiResponse<any>>({
      method: 'GET',
      url: `/resumes/${resumeId}`,
    });
  }

  async updateResume(resumeId: string, data: {
    title?: string;
    content?: any;
    is_active?: boolean;
  }) {
    return this.request<ApiResponse<any>>({
      method: 'PUT',
      url: `/resumes/${resumeId}`,
      data,
    });
  }

  async deleteResume(resumeId: string) {
    return this.request<ApiResponse>({
      method: 'DELETE',
      url: `/resumes/${resumeId}`,
    });
  }

  async analyzeResume(resumeId: string, jobDescription?: string) {
    return this.request<ApiResponse<any>>({
      method: 'POST',
      url: `/resumes/${resumeId}/analyze`,
      data: { jobDescription },
    });
  }

  // Analytics endpoints
  async getDashboardStats() {
    return this.request<ApiResponse<any>>({
      method: 'GET',
      url: '/analytics/dashboard',
    });
  }

  async getMarketInsights() {
    return this.request<ApiResponse<any>>({
      method: 'GET',
      url: '/analytics/market-insights',
    });
  }

  // Notification endpoints
  async getNotifications(params: {
    limit?: number;
    offset?: number;
    unread_only?: boolean;
  } = {}) {
    return this.request<PaginatedResponse<any>>({
      method: 'GET',
      url: '/notifications',
      params,
    });
  }

  async markNotificationRead(notificationId: string) {
    return this.request<ApiResponse>({
      method: 'PUT',
      url: `/notifications/${notificationId}/read`,
    });
  }

  async markAllNotificationsRead() {
    return this.request<ApiResponse>({
      method: 'PUT',
      url: '/notifications/mark-all-read',
    });
  }

  // Chatbot endpoints
  async sendChatMessage(data: {
    message: string;
    conversationId?: string;
    mode?: 'general' | 'resume' | 'interview' | 'career';
  }) {
    return this.request<ApiResponse<{
      conversationId: string;
      message: any;
      tokensUsed: number;
    }>>({
      method: 'POST',
      url: '/chatbot/chat',
      data,
    });
  }

  async getChatConversations(params: {
    limit?: number;
    offset?: number;
  } = {}) {
    return this.request<ApiResponse<any[]>>({
      method: 'GET',
      url: '/chatbot/conversations',
      params,
    });
  }

  async getChatMessages(conversationId: string, params: {
    limit?: number;
    offset?: number;
  } = {}) {
    return this.request<ApiResponse<{
      conversation: any;
      messages: any[];
    }>>({
      method: 'GET',
      url: `/chatbot/conversations/${conversationId}/messages`,
      params,
    });
  }

  async deleteChatConversation(conversationId: string) {
    return this.request<ApiResponse>({
      method: 'DELETE',
      url: `/chatbot/conversations/${conversationId}`,
    });
  }

  // Utility methods
  getDownloadUrl(resumeId: string, format: 'pdf' | 'html' = 'pdf') {
    const token = Cookies.get('auth_token');
    return `${API_URL}/api/resumes/${resumeId}/download?format=${format}&token=${token}`;
  }

  getFileUrl(path: string) {
    return `${API_URL}${path}`;
  }

  // User Profile endpoints
  async getUserProfile() {
    return this.request<ApiResponse<any>>({
      method: 'GET',
      url: '/profile',
    });
  }

  async updateUserProfile(data: any) {
    return this.request<ApiResponse<any>>({
      method: 'PUT',
      url: '/profile',
      data,
    });
  }

  // Admin endpoints
  async getAdminJobs(params: {
    page?: number;
    limit?: number;
    status?: string;
    source?: string;
  } = {}) {
    // Add timestamp to prevent caching
    const paramsWithTimestamp = {
      ...params,
      _t: Date.now()
    };
    
    return this.request<ApiResponse<{
      jobs: any[];
      pagination: any;
    }>>({
      method: 'GET',
      url: '/admin/jobs',
      params: paramsWithTimestamp,
    });
  }

  async importJobUrls(data: {
    urls: string[];
    isDefault?: boolean;
  }) {
    return this.request<ApiResponse<{
      results: any[];
      errors: any[];
      summary: any;
    }>>({
      method: 'POST',
      url: '/admin/jobs/urls',
      data,
    });
  }

  async updateAdminJob(jobId: string, data: any) {
    return this.request<ApiResponse<any>>({
      method: 'PUT',
      url: `/admin/jobs/${jobId}`,
      data,
    });
  }

  async deleteAdminJob(jobId: string) {
    return this.request<ApiResponse>({
      method: 'DELETE',
      url: `/admin/jobs/${jobId}`,
    });
  }

  async refreshAdminJob(jobId: string) {
    return this.request<ApiResponse<any>>({
      method: 'POST',
      url: `/admin/jobs/${jobId}/refresh`,
    });
  }

  async toggleJobDefault(jobId: string) {
    return this.request<ApiResponse<any>>({
      method: 'POST',
      url: `/admin/jobs/${jobId}/toggle-default`,
    });
  }

  // Universal Job Scraper endpoints
  async testUniversalScraper(data: {
    url: string;
  }) {
    return this.request<ApiResponse<{
      isWorking: boolean;
      jobBoardType: string;
      jobsFound: number;
      errors: any[];
      sampleJob: any;
      duration: number;
    }>>({
      method: 'POST',
      url: '/admin/jobs/universal/test',
      data,
    });
  }

  async fetchUniversalJobs(data: {
    url: string;
    companyName?: string;
    maxJobs?: number;
    includeDescription?: boolean;
    waitTime?: number;
  }) {
    return this.request<ApiResponse<{
      success: boolean;
      url: string;
      companyName: string;
      jobBoardType: string;
      jobs: any[];
      totalJobs: number;
      duration: number;
      errors: any[];
    }>>({
      method: 'POST',
      url: '/admin/jobs/universal/fetch',
      data,
    });
  }

  // Ashby Job Scraper endpoints
  async testAshbyScraper(data: {
    url: string;
  }) {
    return this.request<ApiResponse<{
      isWorking: boolean;
      jobsFound: number;
      errors: any[];
      sampleJob: any;
      duration: number;
    }>>({
      method: 'POST',
      url: '/admin/jobs/ashby/test',
      data,
    });
  }

  async fetchAshbyJobs(data: {
    url: string;
    companyName?: string;
    maxJobs?: number;
    includeDescription?: boolean;
    waitTime?: number;
  }) {
    return this.request<ApiResponse<{
      success: boolean;
      url: string;
      companyName: string;
      jobs: any[];
      totalJobs: number;
      duration: number;
      errors: any[];
    }>>({
      method: 'POST',
      url: '/admin/jobs/ashby/fetch',
      data,
    });
  }

  async getRecentScrapedJobs(params: {
    limit?: number;
    source?: string;
    company?: string;
  } = {}) {
    return this.request<ApiResponse<{
      jobs: any[];
      total: number;
      filters: any;
    }>>({
      method: 'GET',
      url: '/admin/jobs/scraped/recent',
      params,
    });
  }

  async getScrapedCompanies() {
    return this.request<ApiResponse<{
      companies: any[];
    }>>({
      method: 'GET',
      url: '/admin/jobs/scraped/companies',
    });
  }

  // Autocompletion APIs
  async searchSkills(query: string, limit = 10) {
    return this.request<ApiResponse<{
      query: string;
      suggestions: Array<{
        display: string;
        value: string;
        type: string;
        jobCount: number;
      }>;
      count: number;
    }>>({
      method: 'GET',
      url: '/skills/search',
      params: { q: query, limit },
    });
  }


  async getPopularSkills(limit = 20) {
    return this.request<ApiResponse<{
      skills: Array<{
        skill: string;
        jobCount: number;
      }>;
      count: number;
    }>>({
      method: 'GET',
      url: '/skills/popular',
      params: { limit },
    });
  }
}

// Create a singleton instance
const api = new ApiClient();

export default api;