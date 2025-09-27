import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import {
  SparklesIcon,
  RocketLaunchIcon,
  DocumentMagnifyingGlassIcon,
  BoltIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  ClockIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  CpuChipIcon,
  PaperAirplaneIcon,
} from '@heroicons/react/24/outline';

const features = [
  {
    name: "AI-Powered Job Matching",
    description: "Our advanced AI analyzes millions of job postings and matches you with opportunities that fit your skills, experience, and preferences.",
    icon: CpuChipIcon,
    benefits: [
      "Smart skill matching with 95% accuracy",
      "Personalized job recommendations",
      "Learning algorithm improves over time",
      "Match score for each opportunity"
    ],
    demo: "https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Automated Applications",
    description: "Save time with intelligent automation that applies to relevant jobs on your behalf while maintaining personalization.",
    icon: PaperAirplaneIcon,
    benefits: [
      "Apply to 50+ jobs per week automatically",
      "Customized cover letters for each role",
      "ATS-optimized application format",
      "Real-time application tracking"
    ],
    demo: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Resume Optimization",
    description: "AI-powered resume analysis and optimization to ensure your resume passes ATS filters and impresses recruiters.",
    icon: DocumentMagnifyingGlassIcon,
    benefits: [
      "ATS compatibility score and fixes",
      "Keyword optimization suggestions",
      "Industry-specific formatting",
      "Multiple resume versions for different roles"
    ],
    demo: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Smart Analytics",
    description: "Get detailed insights into your job search performance with advanced analytics and reporting.",
    icon: ChartBarIcon,
    benefits: [
      "Application response rates",
      "Interview conversion tracking",
      "Market salary insights",
      "Performance improvement suggestions"
    ],
    demo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Interview Preparation",
    description: "AI-powered interview coaching with company-specific questions and personalized feedback.",
    icon: UserGroupIcon,
    benefits: [
      "Company-specific question databases",
      "Mock interview simulations",
      "Answer quality assessment",
      "Confidence building exercises"
    ],
    demo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Security & Privacy",
    description: "Enterprise-grade security ensures your data is protected while maintaining complete control over your privacy.",
    icon: ShieldCheckIcon,
    benefits: [
      "End-to-end encryption",
      "GDPR & CCPA compliant",
      "No data sharing without consent",
      "Secure credential management"
    ],
    demo: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

const stats = [
  { label: "Average Time Saved Per Week", value: "20+", unit: "hours" },
  { label: "Job Match Accuracy", value: "95%", unit: "" },
  { label: "Application Success Rate", value: "3x", unit: "higher" },
  { label: "Interview Rate Improvement", value: "65%", unit: "increase" },
];

const comparisonFeatures = [
  { feature: "AI Job Matching", jobgenie: true, traditional: false },
  { feature: "Automated Applications", jobgenie: true, traditional: false },
  { feature: "Resume Optimization", jobgenie: true, traditional: "limited" },
  { feature: "Real-time Analytics", jobgenie: true, traditional: false },
  { feature: "Interview Preparation", jobgenie: true, traditional: "basic" },
  { feature: "Multi-platform Search", jobgenie: true, traditional: "limited" },
  { feature: "Personalized Coaching", jobgenie: true, traditional: false },
  { feature: "Success Tracking", jobgenie: true, traditional: false },
];

export default function FeaturesPage() {
  return (
    <Layout
      title="Features - JobGenie AI-Powered Job Search Platform"
      description="Discover all the powerful features that make JobGenie the smartest way to find your next job. From AI matching to automated applications."
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-purple-50 pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="heading-1 text-gray-900 mb-6">
              Powerful Features for
              <span className="block gradient-text">Smarter Job Searching</span>
            </h1>
            <p className="body-large text-gray-600 max-w-3xl mx-auto mb-8">
              JobGenie combines cutting-edge AI with automation to transform how you search for jobs. 
              Discover the features that make finding your dream role faster and more successful.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/auth/register" className="btn-primary text-lg px-8 py-4">
                Start Free Trial
              </a>
              <a href="/demo" className="btn-outline text-lg px-8 py-4">
                Watch Demo
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                  <span className="text-2xl ml-1">{stat.unit}</span>
                </div>
                <div className="text-gray-600 text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className={`lg:grid lg:grid-cols-12 lg:gap-16 lg:items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
                    <img
                      src={feature.demo}
                      alt={feature.name}
                      className="w-full h-64 sm:h-80 object-cover"
                    />
                  </div>
                </div>
                
                <div className={`mt-10 lg:mt-0 lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                    <feature.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  
                  <h2 className="heading-2 text-gray-900 mb-4">
                    {feature.name}
                  </h2>
                  
                  <p className="body-large text-gray-600 mb-8">
                    {feature.description}
                  </p>
                  
                  <ul className="space-y-4 mb-8">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-start space-x-3">
                        <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <a
                    href="/demo"
                    className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
                  >
                    <span>See {feature.name} in Action</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="heading-2 text-gray-900 mb-4">
              JobGenie vs Traditional Job Searching
            </h2>
            <p className="body-large text-gray-600">
              See why thousands of professionals choose JobGenie over manual job searching
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-50 rounded-2xl overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-6 py-4 text-left font-semibold text-gray-900">Feature</th>
                    <th className="px-6 py-4 text-center font-semibold text-primary-600">JobGenie</th>
                    <th className="px-6 py-4 text-center font-semibold text-gray-900">Traditional Methods</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row, index) => (
                    <tr key={row.feature} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 font-medium text-gray-900">{row.feature}</td>
                      <td className="px-6 py-4 text-center">
                        {row.jobgenie === true ? (
                          <CheckCircleIcon className="w-6 h-6 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-sm text-gray-600">{row.jobgenie}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {row.traditional === true ? (
                          <CheckCircleIcon className="w-6 h-6 text-green-500 mx-auto" />
                        ) : row.traditional === false ? (
                          <span className="text-red-500">✗</span>
                        ) : (
                          <span className="text-sm text-yellow-600">{row.traditional}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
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
            <RocketLaunchIcon className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="heading-2 text-white mb-6">Ready to Transform Your Job Search?</h2>
            <p className="body-large text-blue-100 mb-8">
              Join thousands of professionals who have accelerated their careers with JobGenie's 
              AI-powered job search platform.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/auth/register"
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-all duration-200"
              >
                Start Free Trial
              </a>
              <a
                href="/contact"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-lg transition-all duration-200"
              >
                Schedule Demo
              </a>
            </div>
            
            <p className="text-blue-200 text-sm mt-6">
              14-day free trial • No credit card required • Cancel anytime
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}