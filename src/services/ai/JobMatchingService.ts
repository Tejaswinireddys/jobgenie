interface JobProfile {
  skills: string[];
  experience: string;
  location: string;
  salaryRange: [number, number];
  jobTypes: string[];
  industries: string[];
  remote: boolean;
  education: string;
  certifications: string[];
}

interface JobMatch {
  jobId: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  matchScore: number;
  reasons: string[];
  skillsMatch: string[];
  missingSkills: string[];
  recommendations: string[];
}

interface AIAnalysis {
  profileStrength: number;
  marketDemand: number;
  salaryExpectation: number;
  skillGaps: string[];
  improvementSuggestions: string[];
  nextSteps: string[];
}

class JobMatchingService {
  private apiKey: string;
  private baseUrl: string;

  constructor() {
    this.apiKey = process.env.NEXT_PUBLIC_AI_API_KEY || '';
    this.baseUrl = process.env.NEXT_PUBLIC_AI_API_URL || 'https://api.jobgenie.ai';
  }

  /**
   * Analyze user profile and provide AI insights
   */
  async analyzeProfile(profile: JobProfile): Promise<AIAnalysis> {
    try {
      // Simulate AI analysis (in real app, this would call your AI API)
      const analysis: AIAnalysis = {
        profileStrength: this.calculateProfileStrength(profile),
        marketDemand: this.calculateMarketDemand(profile),
        salaryExpectation: this.calculateSalaryExpectation(profile),
        skillGaps: this.identifySkillGaps(profile),
        improvementSuggestions: this.generateImprovementSuggestions(profile),
        nextSteps: this.generateNextSteps(profile)
      };

      return analysis;
    } catch (error) {
      console.error('Error analyzing profile:', error);
      throw new Error('Failed to analyze profile');
    }
  }

  /**
   * Find job matches using AI
   */
  async findJobMatches(profile: JobProfile, limit: number = 10): Promise<JobMatch[]> {
    try {
      // Simulate AI job matching (in real app, this would call your AI API)
      const matches: JobMatch[] = [];
      
      // Mock job data
      const mockJobs = [
        {
          id: '1',
          title: 'Senior Software Engineer',
          company: 'Google',
          location: 'Mountain View, CA',
          salary: '$150,000 - $200,000',
          skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'Docker'],
          type: 'full-time',
          industry: 'Technology',
          remote: true
        },
        {
          id: '2',
          title: 'Product Manager',
          company: 'Meta',
          location: 'Menlo Park, CA',
          salary: '$130,000 - $180,000',
          skills: ['Product Strategy', 'Analytics', 'User Research', 'Agile'],
          type: 'full-time',
          industry: 'Technology',
          remote: true
        },
        {
          id: '3',
          title: 'UX Designer',
          company: 'Apple',
          location: 'Cupertino, CA',
          salary: '$120,000 - $160,000',
          skills: ['Figma', 'Sketch', 'User Research', 'Prototyping'],
          type: 'full-time',
          industry: 'Technology',
          remote: false
        }
      ];

      for (const job of mockJobs) {
        const matchScore = this.calculateMatchScore(profile, job);
        if (matchScore > 0.6) { // Only include matches above 60%
          const match: JobMatch = {
            jobId: job.id,
            title: job.title,
            company: job.company,
            location: job.location,
            salary: job.salary,
            matchScore,
            reasons: this.generateMatchReasons(profile, job),
            skillsMatch: this.findMatchingSkills(profile.skills, job.skills),
            missingSkills: this.findMissingSkills(profile.skills, job.skills),
            recommendations: this.generateRecommendations(profile, job)
          };
          matches.push(match);
        }
      }

      // Sort by match score
      return matches.sort((a, b) => b.matchScore - a.matchScore).slice(0, limit);
    } catch (error) {
      console.error('Error finding job matches:', error);
      throw new Error('Failed to find job matches');
    }
  }

  /**
   * Optimize resume for specific job
   */
  async optimizeResume(resumeText: string, jobDescription: string): Promise<{
    optimizedResume: string;
    improvements: string[];
    atsScore: number;
    keywordSuggestions: string[];
  }> {
    try {
      // Simulate AI resume optimization
      const improvements = [
        'Add more specific technical skills',
        'Include quantifiable achievements',
        'Optimize for ATS keywords',
        'Improve action verb usage'
      ];

      const keywordSuggestions = this.extractKeywords(jobDescription);
      const atsScore = this.calculateATSScore(resumeText, jobDescription);

      return {
        optimizedResume: this.optimizeResumeText(resumeText, jobDescription),
        improvements,
        atsScore,
        keywordSuggestions
      };
    } catch (error) {
      console.error('Error optimizing resume:', error);
      throw new Error('Failed to optimize resume');
    }
  }

  /**
   * Generate interview questions
   */
  async generateInterviewQuestions(jobTitle: string, company: string, jobDescription: string): Promise<{
    technical: string[];
    behavioral: string[];
    companySpecific: string[];
    tips: string[];
  }> {
    try {
      // Simulate AI interview question generation
      return {
        technical: [
          'Explain your experience with React and its lifecycle methods',
          'How would you optimize a slow-loading web application?',
          'Describe your approach to testing and quality assurance'
        ],
        behavioral: [
          'Tell me about a time you had to work with a difficult team member',
          'Describe a project where you had to learn a new technology quickly',
          'How do you handle tight deadlines and competing priorities?'
        ],
        companySpecific: [
          `What interests you about working at ${company}?`,
          'How do you see yourself contributing to our mission?',
          'What questions do you have about our company culture?'
        ],
        tips: [
          'Research the company thoroughly',
          'Prepare specific examples for behavioral questions',
          'Practice explaining technical concepts clearly',
          'Prepare thoughtful questions to ask the interviewer'
        ]
      };
    } catch (error) {
      console.error('Error generating interview questions:', error);
      throw new Error('Failed to generate interview questions');
    }
  }

  /**
   * Analyze salary expectations
   */
  async analyzeSalary(location: string, jobTitle: string, experience: string): Promise<{
    marketRange: [number, number];
    recommendation: number;
    factors: string[];
    negotiationTips: string[];
  }> {
    try {
      // Simulate AI salary analysis
      const baseSalary = this.getBaseSalary(jobTitle, experience);
      const locationMultiplier = this.getLocationMultiplier(location);
      const marketRange: [number, number] = [
        Math.round(baseSalary * locationMultiplier * 0.8),
        Math.round(baseSalary * locationMultiplier * 1.2)
      ];

      return {
        marketRange,
        recommendation: Math.round(baseSalary * locationMultiplier),
        factors: [
          'Experience level',
          'Location cost of living',
          'Industry demand',
          'Company size and funding'
        ],
        negotiationTips: [
          'Research market rates thoroughly',
          'Highlight unique skills and achievements',
          'Consider total compensation package',
          'Be prepared to justify your request'
        ]
      };
    } catch (error) {
      console.error('Error analyzing salary:', error);
      throw new Error('Failed to analyze salary');
    }
  }

  // Private helper methods
  private calculateProfileStrength(profile: JobProfile): number {
    let strength = 0;
    strength += profile.skills.length * 10;
    strength += profile.certifications.length * 5;
    strength += profile.industries.length * 3;
    return Math.min(strength, 100);
  }

  private calculateMarketDemand(profile: JobProfile): number {
    // Simulate market demand calculation
    return Math.random() * 40 + 60; // 60-100%
  }

  private calculateSalaryExpectation(profile: JobProfile): number {
    const [min, max] = profile.salaryRange;
    return (min + max) / 2;
  }

  private identifySkillGaps(profile: JobProfile): string[] {
    const inDemandSkills = ['React', 'Node.js', 'TypeScript', 'AWS', 'Docker', 'Kubernetes'];
    return inDemandSkills.filter(skill => !profile.skills.includes(skill));
  }

  private generateImprovementSuggestions(profile: JobProfile): string[] {
    return [
      'Add more technical certifications',
      'Gain experience with cloud platforms',
      'Develop leadership skills',
      'Build a strong portfolio'
    ];
  }

  private generateNextSteps(profile: JobProfile): string[] {
    return [
      'Update your resume with latest skills',
      'Practice coding interviews',
      'Network with industry professionals',
      'Apply to 5-10 relevant positions weekly'
    ];
  }

  private calculateMatchScore(profile: JobProfile, job: any): number {
    let score = 0;
    const skillMatches = this.findMatchingSkills(profile.skills, job.skills);
    score += (skillMatches.length / job.skills.length) * 60;
    
    if (profile.remote === job.remote) score += 20;
    if (profile.industries.includes(job.industry)) score += 20;
    
    return Math.min(score, 100) / 100;
  }

  private findMatchingSkills(profileSkills: string[], jobSkills: string[]): string[] {
    return profileSkills.filter(skill => 
      jobSkills.some(jobSkill => 
        jobSkill.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(jobSkill.toLowerCase())
      )
    );
  }

  private findMissingSkills(profileSkills: string[], jobSkills: string[]): string[] {
    return jobSkills.filter(skill => 
      !profileSkills.some(profileSkill => 
        profileSkill.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(profileSkill.toLowerCase())
      )
    );
  }

  private generateMatchReasons(profile: JobProfile, job: any): string[] {
    const reasons = [];
    const skillMatches = this.findMatchingSkills(profile.skills, job.skills);
    
    if (skillMatches.length > 0) {
      reasons.push(`Strong match in ${skillMatches.length} key skills`);
    }
    
    if (profile.remote === job.remote) {
      reasons.push('Remote work preference matches');
    }
    
    if (profile.industries.includes(job.industry)) {
      reasons.push('Industry experience aligns');
    }
    
    return reasons;
  }

  private generateRecommendations(profile: JobProfile, job: any): string[] {
    const recommendations = [];
    const missingSkills = this.findMissingSkills(profile.skills, job.skills);
    
    if (missingSkills.length > 0) {
      recommendations.push(`Consider learning: ${missingSkills.slice(0, 3).join(', ')}`);
    }
    
    recommendations.push('Highlight relevant projects in your application');
    recommendations.push('Prepare specific examples of your achievements');
    
    return recommendations;
  }

  private extractKeywords(jobDescription: string): string[] {
    // Simple keyword extraction (in real app, use NLP)
    const keywords = jobDescription.toLowerCase()
      .match(/\b(react|node|typescript|aws|docker|kubernetes|python|java|javascript|sql|git|agile|scrum)\b/g) || [];
    return [...new Set(keywords)];
  }

  private calculateATSScore(resumeText: string, jobDescription: string): number {
    const resumeKeywords = this.extractKeywords(resumeText);
    const jobKeywords = this.extractKeywords(jobDescription);
    const matches = resumeKeywords.filter(keyword => jobKeywords.includes(keyword));
    return Math.round((matches.length / jobKeywords.length) * 100);
  }

  private optimizeResumeText(resumeText: string, jobDescription: string): string {
    // Simple optimization (in real app, use AI)
    const keywords = this.extractKeywords(jobDescription);
    let optimized = resumeText;
    
    keywords.forEach(keyword => {
      if (!optimized.toLowerCase().includes(keyword)) {
        optimized += `\n\n• Proficient in ${keyword}`;
      }
    });
    
    return optimized;
  }

  private getBaseSalary(jobTitle: string, experience: string): number {
    const baseSalaries: { [key: string]: number } = {
      'software engineer': 80000,
      'product manager': 90000,
      'ux designer': 70000,
      'data scientist': 85000
    };
    
    const title = jobTitle.toLowerCase();
    return baseSalaries[title] || 75000;
  }

  private getLocationMultiplier(location: string): number {
    const multipliers: { [key: string]: number } = {
      'san francisco': 1.4,
      'new york': 1.3,
      'seattle': 1.2,
      'austin': 1.1,
      'remote': 1.0
    };
    
    const loc = location.toLowerCase();
    return multipliers[loc] || 1.0;
  }
}

export default JobMatchingService;


