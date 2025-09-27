import { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { 
  PlayIcon,
  UserIcon,
  MagnifyingGlassIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

const demoSteps = [
  {
    id: 1,
    title: 'Create Your Profile',
    description: 'Set up your professional profile with skills, experience, and preferences.',
    icon: UserIcon,
    duration: '2 minutes',
    features: ['AI-powered profile optimization', 'Skill matching', 'Career preferences'],
  },
  {
    id: 2,
    title: 'AI Job Matching',
    description: 'Our AI analyzes thousands of jobs to find perfect matches for your profile.',
    icon: MagnifyingGlassIcon,
    duration: '30 seconds',
    features: ['Smart job discovery', '90%+ match accuracy', 'Real-time updates'],
  },
  {
    id: 3,
    title: 'Resume Generation',
    description: 'Generate ATS-optimized resumes tailored for each job application.',
    icon: DocumentTextIcon,
    duration: '1 minute',
    features: ['ATS optimization', 'Multiple templates', 'Keyword matching'],
  },
  {
    id: 4,
    title: 'Automated Applications',
    description: 'Apply to multiple jobs with customized applications automatically.',
    icon: CheckCircleIcon,
    duration: 'Continuous',
    features: ['Bulk applications', 'Cover letter generation', 'Follow-up tracking'],
  },
];

const demoMetrics = [
  { label: 'Jobs Applied', value: 47, suffix: '' },
  { label: 'Match Score', value: 92, suffix: '%' },
  { label: 'Response Rate', value: 34, suffix: '%' },
  { label: 'Interviews', value: 8, suffix: '' },
];

export default function DemoPage() {
  const [activeStep, setActiveStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayDemo = () => {
    setIsPlaying(true);
    setActiveStep(1);
    
    // Simulate demo progression
    setTimeout(() => setActiveStep(2), 2000);
    setTimeout(() => setActiveStep(3), 4000);
    setTimeout(() => setActiveStep(4), 6000);
    setTimeout(() => setIsPlaying(false), 8000);
  };

  return (
    <Layout
      title="JobGenie Demo - See How It Works"
      description="Watch JobGenie in action and see how AI-powered job search automation can transform your career."
    >
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50">
        {/* Header */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="heading-1 text-gray-900 mb-6">
                See JobGenie in Action
              </h1>
              <p className="body-large text-gray-600 mb-8 max-w-2xl mx-auto">
                Watch how our AI-powered platform can transform your job search and help you land your dream job 10x faster.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={handlePlayDemo}
                  disabled={isPlaying}
                  className="btn-primary text-lg px-8 py-4 flex items-center space-x-2 disabled:opacity-50"
                >
                  <PlayIcon className="w-5 h-5" />
                  <span>{isPlaying ? 'Demo Playing...' : 'Start Demo'}</span>
                </button>
                
                <a
                  href="/auth/register"
                  className="btn-outline text-lg px-8 py-4 flex items-center space-x-2"
                >
                  <span>Try It Free</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Demo Dashboard */}
        <section className="pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Dashboard Header */}
              <div className="bg-gradient-to-r from-primary-600 to-purple-700 px-8 py-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <SparklesIcon className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">JobGenie Dashboard</h2>
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-white text-sm">Live Demo</span>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-gray-50">
                {demoMetrics.map((metric, index) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white p-6 rounded-xl shadow-soft text-center"
                  >
                    <div className="text-3xl font-bold text-primary-600 mb-1">
                      {isPlaying ? (
                        <span className="tabular-nums">
                          {Math.floor(metric.value * (activeStep / 4))}
                        </span>
                      ) : (
                        metric.value
                      )}
                      <span className="text-lg">{metric.suffix}</span>
                    </div>
                    <div className="text-sm text-gray-600">{metric.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Demo Steps */}
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {demoSteps.map((step, index) => (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0.3 }}
                      animate={{ 
                        opacity: isPlaying ? (activeStep >= step.id ? 1 : 0.3) : 1,
                        scale: isPlaying ? (activeStep === step.id ? 1.05 : 1) : 1 
                      }}
                      transition={{ duration: 0.3 }}
                      className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                        isPlaying && activeStep === step.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 bg-white'
                      }`}
                    >
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          isPlaying && activeStep >= step.id
                            ? 'bg-primary-500 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          <step.icon className="w-6 h-6" />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {step.title}
                            </h3>
                            <span className="text-sm text-gray-500">
                              {step.duration}
                            </span>
                          </div>
                          
                          <p className="text-gray-600 mb-4">
                            {step.description}
                          </p>
                          
                          <div className="space-y-2">
                            {step.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-center space-x-2 text-sm">
                                <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0" />
                                <span className="text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                          
                          {isPlaying && activeStep === step.id && (
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 2 }}
                              className="mt-4 h-2 bg-primary-500 rounded-full"
                            />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Showcase */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="heading-2 text-gray-900 mb-4">
                Why JobGenie Works So Well
              </h2>
              <p className="body-large text-gray-600 max-w-2xl mx-auto">
                Our platform combines cutting-edge AI with proven job search strategies to maximize your success.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <SparklesIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Smart AI Matching</h3>
                <p className="text-gray-600">
                  Advanced algorithms analyze your profile against millions of job postings to find perfect matches with 90%+ accuracy.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <CheckCircleIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Automated Process</h3>
                <p className="text-gray-600">
                  Save 40+ hours per week by automating applications, follow-ups, and interview scheduling with intelligent workflows.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <DocumentTextIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">ATS Optimization</h3>
                <p className="text-gray-600">
                  Every resume is automatically optimized for Applicant Tracking Systems, increasing your chances of getting noticed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary-600 to-purple-700">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="heading-2 text-white mb-6">
                Ready to Revolutionize Your Job Search?
              </h2>
              <p className="body-large text-blue-100 mb-8">
                Join thousands of professionals who are finding better jobs faster with JobGenie's AI automation.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/auth/register"
                  className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <SparklesIcon className="w-5 h-5" />
                  <span>Start Free Trial</span>
                </a>
                
                <button
                  onClick={handlePlayDemo}
                  className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <PlayIcon className="w-5 h-5" />
                  <span>Watch Demo Again</span>
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
}