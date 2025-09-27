import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import JobMatchingService from '../../services/ai/JobMatchingService';

interface RealAIJobSearchProps {
  className?: string;
}

const RealAIJobSearch: React.FC<RealAIJobSearchProps> = ({ className = '' }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [matches, setMatches] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const aiService = new JobMatchingService();

  const analyzeProfile = async () => {
    setIsAnalyzing(true);
    setError(null);

    try {
      // Mock user profile
      const profile = {
        skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
        experience: '3-5 years',
        location: 'San Francisco',
        salaryRange: [100000, 150000] as [number, number],
        jobTypes: ['full-time'],
        industries: ['Technology'],
        remote: true,
        education: 'Bachelor\'s',
        certifications: ['AWS Certified']
      };

      const [analysisResult, matchesResult] = await Promise.all([
        aiService.analyzeProfile(profile),
        aiService.findJobMatches(profile, 5)
      ]);

      setAnalysis(analysisResult);
      setMatches(matchesResult);
    } catch (err) {
      setError('Failed to analyze profile. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    analyzeProfile();
  }, []);

  return (
    <div className={`glass-card p-6 rounded-2xl border border-white/20 ${className}`}>
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
          <span className="text-white font-bold">AI</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">AI Job Analysis</h3>
          <p className="text-sm text-gray-300">Real AI-powered insights</p>
        </div>
      </div>

      {isAnalyzing ? (
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="animate-spin w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full" />
            <span className="text-white">Analyzing your profile...</span>
          </div>
        </div>
      ) : error ? (
        <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
          <p className="text-red-300">{error}</p>
          <button
            onClick={analyzeProfile}
            className="mt-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Retry Analysis
          </button>
        </div>
      ) : analysis ? (
        <div className="space-y-4">
          {/* Analysis Results */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-500/20 rounded-lg">
              <div className="text-2xl font-bold text-blue-300">{analysis.profileStrength}%</div>
              <div className="text-sm text-blue-200">Profile Strength</div>
            </div>
            <div className="p-4 bg-green-500/20 rounded-lg">
              <div className="text-2xl font-bold text-green-300">{analysis.marketDemand}%</div>
              <div className="text-sm text-green-200">Market Demand</div>
            </div>
            <div className="p-4 bg-purple-500/20 rounded-lg">
              <div className="text-2xl font-bold text-purple-300">${analysis.salaryExpectation.toLocaleString()}</div>
              <div className="text-sm text-purple-200">Expected Salary</div>
            </div>
          </div>

          {/* Job Matches */}
          {matches.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-white font-semibold">AI Job Matches</h4>
              {matches.map((match, index) => (
                <motion.div
                  key={match.jobId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-white/5 rounded-lg border border-white/10"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h5 className="text-white font-semibold">{match.title}</h5>
                      <p className="text-gray-300 text-sm">{match.company} • {match.location}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-400">{Math.round(match.matchScore * 100)}%</div>
                      <div className="text-xs text-gray-400">Match</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-300 mb-2">{match.salary}</div>
                  <div className="flex flex-wrap gap-2">
                    {match.skillsMatch.slice(0, 3).map((skill: string) => (
                      <span key={skill} className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Recommendations */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold">AI Recommendations</h4>
            <div className="space-y-2">
              {analysis.improvementSuggestions.map((suggestion: string, index: number) => (
                <div key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{suggestion}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default RealAIJobSearch;


