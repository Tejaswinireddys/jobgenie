import { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import {
  MagnifyingGlassIcon,
  QuestionMarkCircleIcon,
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  VideoCameraIcon,
  DocumentTextIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from '@heroicons/react/24/outline';

const helpCategories = [
  {
    title: "Getting Started",
    icon: BookOpenIcon,
    articles: [
      "Creating your JobGenie account",
      "Setting up your job preferences",
      "Uploading and optimizing your resume",
      "Understanding the dashboard",
    ],
  },
  {
    title: "Job Search",
    icon: MagnifyingGlassIcon,
    articles: [
      "How AI job matching works",
      "Setting up job alerts",
      "Filtering and refining search results",
      "Saving and organizing job opportunities",
    ],
  },
  {
    title: "Applications",
    icon: DocumentTextIcon,
    articles: [
      "Automated application process",
      "Customizing cover letters",
      "Tracking application status",
      "Managing multiple applications",
    ],
  },
  {
    title: "Account & Billing",
    icon: QuestionMarkCircleIcon,
    articles: [
      "Managing your subscription",
      "Updating payment methods",
      "Understanding pricing plans",
      "Canceling or pausing service",
    ],
  },
];

const faqs = [
  {
    question: "How does JobGenie's AI matching work?",
    answer: "Our AI analyzes your resume, skills, experience, and preferences to match you with relevant job opportunities. It considers factors like job requirements, company culture, salary expectations, and location preferences to provide highly targeted recommendations.",
  },
  {
    question: "Is my personal information secure?",
    answer: "Absolutely. We use enterprise-grade encryption and security measures to protect your data. Your information is never shared with third parties without your explicit consent, and you have full control over your privacy settings.",
  },
  {
    question: "Can I customize my automated applications?",
    answer: "Yes! While JobGenie automates the application process, you can customize cover letters, set application preferences, and review applications before they're submitted. You maintain full control over your job search.",
  },
  {
    question: "What job boards and companies does JobGenie search?",
    answer: "JobGenie searches across major job boards including LinkedIn, Indeed, Glassdoor, and company career pages. We continuously expand our network to ensure comprehensive coverage of available opportunities.",
  },
  {
    question: "How much does JobGenie cost?",
    answer: "We offer flexible pricing plans starting from $29/month for basic features, with premium plans for advanced AI features and unlimited applications. All plans include a 14-day free trial.",
  },
  {
    question: "Can I pause or cancel my subscription anytime?",
    answer: "Yes, you can pause or cancel your subscription at any time from your account settings. There are no long-term contracts or cancellation fees.",
  },
];

const supportOptions = [
  {
    title: "Live Chat",
    description: "Get instant help from our support team",
    icon: ChatBubbleLeftRightIcon,
    action: "Start Chat",
    availability: "Mon-Fri, 9AM-6PM PST",
  },
  {
    title: "Video Tutorials",
    description: "Watch step-by-step guides and tutorials",
    icon: VideoCameraIcon,
    action: "Browse Videos",
    availability: "Available 24/7",
  },
  {
    title: "Email Support",
    description: "Send us detailed questions or feedback",
    icon: DocumentTextIcon,
    action: "Send Email",
    availability: "Response within 24 hours",
  },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <Layout
      title="Help Center - JobGenie Support"
      description="Find answers to common questions, browse tutorials, and get help with your JobGenie account and job search."
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-purple-50 pt-16 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="heading-1 text-gray-900 mb-6">
              How can we help you?
            </h1>
            <p className="body-large text-gray-600 mb-8">
              Search our knowledge base or browse categories to find the answers you need.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <input
                type="text"
                placeholder="Search for help articles, guides, or FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-4 pl-12 pr-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
              />
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="heading-2 text-gray-900 mb-4">Browse by Category</h2>
            <p className="body-large text-gray-600">
              Find help articles organized by topic
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {helpCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <category.icon className="w-6 h-6 text-primary-600" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {category.title}
                </h3>
                
                <ul className="space-y-2">
                  {category.articles.map((article, articleIndex) => (
                    <li key={articleIndex}>
                      <a
                        href={`/help/${category.title.toLowerCase().replace(/\s+/g, '-')}/${article.toLowerCase().replace(/\s+/g, '-')}`}
                        className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
                      >
                        {article}
                      </a>
                    </li>
                  ))}
                </ul>
                
                <a
                  href={`/help/${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="inline-flex items-center space-x-1 text-primary-600 hover:text-primary-700 font-medium mt-4"
                >
                  <span>View all articles</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="heading-2 text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="body-large text-gray-600">
              Quick answers to common questions about JobGenie
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-sm border border-gray-200"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 focus:outline-none focus:bg-gray-50"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUpIcon className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                
                {expandedFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="heading-2 text-gray-900 mb-4">Need More Help?</h2>
            <p className="body-large text-gray-600">
              Choose the support option that works best for you
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportOptions.map((option, index) => (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8 bg-gray-50 rounded-xl"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <option.icon className="w-8 h-8 text-primary-600" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {option.title}
                </h3>
                
                <p className="text-gray-600 mb-4">
                  {option.description}
                </p>
                
                <p className="text-sm text-gray-500 mb-6">
                  {option.availability}
                </p>
                
                <button className="btn-outline w-full">
                  {option.action}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-purple-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2 text-white mb-4">
              Still Have Questions?
            </h2>
            <p className="body-large text-blue-100 mb-8">
              Our support team is here to help you succeed with JobGenie.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-all duration-200"
              >
                Contact Support
              </a>
              <a
                href="mailto:support@jobgenie.com"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-lg transition-all duration-200"
              >
                Email Us Directly
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}