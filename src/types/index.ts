// User types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role?: 'user' | 'admin';
  subscription: 'free' | 'premium' | 'enterprise';
  preferences: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  job_types: string[];
  salary_range: {
    min: number;
    max: number;
  };
  locations: string[];
  skills: string[];
  experience_level: 'entry' | 'mid' | 'senior' | 'executive';
  remote_work: boolean;
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
}

// Job types
export interface Job {
  id: string;
  title: string;
  company_name: string;
  company_logo?: string;
  location: string;
  salary_min?: number;
  salary_max?: number;
  salary_currency: string;
  job_type: 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship';
  experience_level: 'entry' | 'mid' | 'senior' | 'executive';
  remote_allowed: boolean;
  description: string;
  skills_required: string[];
  requirements: string[];
  benefits: string[];
  source: 'linkedin' | 'indeed' | 'glassdoor' | 'company_direct';
  external_url: string;
  posted_date: string;
  expires_at?: string;
  is_active: boolean;
  created_at: string;
}

export interface JobMatch {
  id: string;
  job_id: string;
  user_id: string;
  match_score: number;
  skill_match: number;
  location_match: number;
  salary_match: number;
  experience_match: number;
  reasons: string[];
  job: Job;
  created_at: string;
}

// Application types
export interface Application {
  id: string;
  user_id: string;
  job_id: string;
  resume_id?: string;
  status: ApplicationStatus;
  cover_letter?: string;
  application_url?: string;
  submitted_at?: string;
  notes?: string;
  interview_scheduled_at?: string;
  interview_type?: 'phone' | 'video' | 'in-person';
  interview_location?: string;
  interviewer?: string;
  job: Job;
  resume?: Resume;
  created_at: string;
  updated_at: string;
}

export type ApplicationStatus = 
  | 'draft'
  | 'submitted' 
  | 'under_review'
  | 'interview_scheduled'
  | 'interviewed'
  | 'offer_received'
  | 'accepted'
  | 'rejected'
  | 'withdrawn';

// Resume types
export interface Resume {
  id: string;
  user_id: string;
  title: string;
  content: ResumeContent;
  file_url?: string;
  template_id: string;
  is_master: boolean;
  job_id?: string;
  ats_score?: number;
  customization_summary?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ResumeContent {
  personal_info: {
    name: string;
    email: string;
    phone: string;
    address: string;
    linkedin?: string;
    website?: string;
  };
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  certifications?: CertificationItem[];
  projects?: ProjectItem[];
  languages?: LanguageItem[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  start_date: string;
  end_date?: string;
  current: boolean;
  description: string;
  achievements?: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  school: string;
  location: string;
  graduation_date: string;
  gpa?: string;
  honors?: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  issue_date: string;
  expiry_date?: string;
  credential_id?: string;
  url?: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  technologies: string[];
  url?: string;
  github?: string;
  start_date: string;
  end_date?: string;
}

export interface LanguageItem {
  language: string;
  proficiency: 'basic' | 'conversational' | 'fluent' | 'native';
}

// Notification types
export interface Notification {
  id: string;
  user_id: string;
  type: 'new_job_matches' | 'application_update' | 'interview_reminder' | 'system_update';
  title: string;
  message: string;
  data?: Record<string, any>;
  read: boolean;
  created_at: string;
}

// Analytics types
export interface DashboardStats {
  total_applications: number;
  active_applications: number;
  interview_rate: number;
  response_rate: number;
  new_matches_today: number;
  applications_by_status: StatusBreakdown[];
  recent_activity: ActivityItem[];
  monthly_applications: MonthlyData[];
}

export interface StatusBreakdown {
  status: ApplicationStatus;
  count: number;
  percentage: number;
}

export interface ActivityItem {
  id: string;
  type: 'application' | 'match' | 'interview' | 'status_change';
  title: string;
  description: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface MonthlyData {
  month: string;
  applications: number;
  interviews: number;
  offers: number;
}

export interface MarketInsights {
  trending_skills: SkillTrend[];
  salary_trends: SalaryTrend[];
  location_trends: LocationTrend[];
  industry_growth: IndustryTrend[];
}

export interface SkillTrend {
  skill: string;
  demand_change: number;
  avg_salary: number;
  job_count: number;
}

export interface SalaryTrend {
  position: string;
  location: string;
  min_salary: number;
  max_salary: number;
  avg_salary: number;
  trend: 'up' | 'down' | 'stable';
}

export interface LocationTrend {
  city: string;
  state: string;
  job_count: number;
  avg_salary: number;
  remote_percentage: number;
}

export interface IndustryTrend {
  industry: string;
  growth_rate: number;
  job_count: number;
  avg_salary: number;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  code?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  data: T[];
  count: number;
  total?: number;
  page?: number;
  limit?: number;
  hasMore?: boolean;
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  preferences: Partial<UserPreferences>;
}

export interface JobSearchForm {
  query: string;
  location: string;
  job_type?: string[];
  experience_level?: string;
  salary_min?: number;
  salary_max?: number;
  remote_only?: boolean;
}

export interface ApplicationForm {
  jobId: string;
  resumeId?: string;
  coverLetter?: string;
  generateCoverLetter?: boolean;
  notes?: string;
}

// Component Props
export interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

export interface PageProps {
  params?: Record<string, string>;
  searchParams?: Record<string, string | string[]>;
}