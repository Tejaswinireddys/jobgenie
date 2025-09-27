import React, { useState, useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import { motion } from 'framer-motion';
import {
  SparklesIcon,
  CpuChipIcon,
  ChartBarIcon,
  BriefcaseIcon,
  UserIcon,
  MapPinIcon,
  CurrencyDollarIcon,
  ClockIcon,
  StarIcon,
  CheckIcon,
  ArrowRightIcon,
  LightBulbIcon,
  TrophyIcon,
  BoltIcon,
  ArrowTrendingUpIcon,
  UserPlusIcon,
  GlobeAltIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  CalendarDaysIcon,
  WrenchScrewdriverIcon,
  PuzzlePieceIcon,
  BeakerIcon,
  CommandLineIcon,
  ShieldCheckIcon,
  BellIcon,
  EyeIcon,
  HeartIcon,
  FireIcon,
  SunIcon,
  MoonIcon,
  Bars3Icon,
  XMarkIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  VolumeUpIcon,
  VolumeOffIcon,
  AdjustmentsHorizontalIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

export default function AIMatchPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [matches, setMatches] = useState<any[]>([]);

  useEffect(() => {
    // Simulate AI analysis
    setIsAnalyzing(true);
    setTimeout(() => {
      setAnalysis({
        profileStrength: 85,
        marketDemand: 92,
        salaryExpectation: 125000,
        skillGaps: ['Kubernetes', 'Docker', 'AWS'],
        improvements: [
          'Add cloud certifications',
          'Build more projects',
          'Network with professionals'
        ]
      });
      
      setMatches([
        {
          id: '1',
          title: 'Senior Software Engineer',
          company: 'Google',
          location: 'Mountain View, CA',
          salary: '$150,000 - $200,000',
          matchScore: 95,
          skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
          type: 'full-time',
          remote: true
        },
        {
          id: '2',
          title: 'Full Stack Developer',
          company: 'Meta',
          location: 'Menlo Park, CA',
          salary: '$130,000 - $180,000',
          matchScore: 88,
          skills: ['React', 'Node.js', 'Python', 'Docker'],
          type: 'full-time',
          remote: true
        }
      ]);
      
      setIsAnalyzing(false);
    }, 2000);
  }, []);

  return (
    <Layout
      title="AI Job Matching - JobGenie"
      description="AI-powered job matching with personalized recommendations"
      requireAuth={true}
    >
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center justify-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <SparklesIcon className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-4xl font-bold">AI Job Matching</h1>
              </div>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Get personalized job recommendations powered by AI
              </p>
            </motion.div>
          </div>

          {isAnalyzing ? (
            <div className="text-center py-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-6"
              />
              <h2 className="text-2xl font-semibold mb-4">Analyzing Your Profile...</h2>
              <p className="text-gray-300">Our AI is finding the perfect job matches for you</p>
            </div>
          ) : analysis ? (
            <div className="space-y-8">
              {/* Analysis Results */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                <div className="glass-card p-6 rounded-2xl border border-white/20">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                      <UserIcon className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-semibold">Profile Strength</h3>
                  </div>
                  <div className="text-3xl font-bold text-blue-400 mb-2">{analysis.profileStrength}%</div>
                  <p className="text-sm text-gray-300">Based on your skills and experience</p>
                </div>

                <div className="glass-card p-6 rounded-2xl border border-white/20">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                      <ChartBarIcon className="w-5 h-5 text-green-400" />
                    </div>
                    <h3 className="text-lg font-semibold">Market Demand</h3>
                  </div>
                  <div className="text-3xl font-bold text-green-400 mb-2">{analysis.marketDemand}%</div>
                  <p className="text-sm text-gray-300">Current demand for your skills</p>
                </div>

                <div className="glass-card p-6 rounded-2xl border border-white/20">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                      <CurrencyDollarIcon className="w-5 h-5 text-purple-400" />
                    </div>
                    <h3 className="text-lg font-semibold">Expected Salary</h3>
                  </div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">
                    ${analysis.salaryExpectation.toLocaleString()}
                  </div>
                  <p className="text-sm text-gray-300">Based on market analysis</p>
                </div>
              </motion.div>

              {/* Job Matches */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold">AI Job Matches</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {matches.map((match, index) => (
                    <motion.div
                      key={match.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-card p-6 rounded-2xl border border-white/20 hover:border-white/30 transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold mb-2">{match.title}</h3>
                          <div className="flex items-center space-x-4 text-gray-300">
                            <div className="flex items-center space-x-1">
                              <BuildingOfficeIcon className="w-4 h-4" />
                              <span>{match.company}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPinIcon className="w-4 h-4" />
                              <span>{match.location}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-400">{match.matchScore}%</div>
                          <div className="text-xs text-gray-400">Match</div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <CurrencyDollarIcon className="w-4 h-4 text-green-400" />
                          <span className="text-green-300 font-semibold">{match.salary}</span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {match.skills.map((skill: string) => (
                            <span
                              key={skill}
                              className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-300">
                            {match.remote ? 'Remote' : 'On-site'} • {match.type}
                          </span>
                        </div>

                        <motion.button
                          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-200 flex items-center justify-center space-x-2"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <span>Apply Now</span>
                          <ArrowRightIcon className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Recommendations */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="glass-card p-6 rounded-2xl border border-white/20"
              >
                <h3 className="text-xl font-semibold mb-4">AI Recommendations</h3>
                <div className="space-y-3">
                  {analysis.improvements.map((improvement: string, index: number) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-gray-300">{improvement}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          ) : null}
        </div>
      </div>
    </Layout>
  );
}


