import { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import {
  CheckIcon,
  XMarkIcon,
  SparklesIcon,
  RocketLaunchIcon,
  StarIcon,
  QuestionMarkCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from '@heroicons/react/24/outline';

const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for getting started with AI-powered job search",
    monthlyPrice: 0,
    yearlyPrice: 0,
    popular: false,
    features: [
      "5 AI job matches per week",
      "Basic resume optimization",
      "Manual job applications",
      "Email support",
      "Basic job search analytics",
    ],
    limitations: [
      "Limited to 20 applications/month",
      "No automated applications",
      "Basic ATS optimization",
      "Standard response time",
    ],
    cta: "Get Started Free",
    ctaLink: "/auth/register",
  },
  {
    name: "Professional",
    description: "Most popular plan for active job seekers",
    monthlyPrice: 29,
    yearlyPrice: 290,
    popular: true,
    features: [
      "Unlimited AI job matches",
      "Advanced resume optimization",
      "50 automated applications/week",
      "Custom cover letter generation",
      "Priority email support",
      "Advanced analytics dashboard",
      "Interview preparation tools",
      "Salary negotiation insights",
    ],
    limitations: [],
    cta: "Start Free Trial",
    ctaLink: "/auth/register?plan=professional",
  },
  {
    name: "Premium",
    description: "For serious professionals who want maximum results",
    monthlyPrice: 79,
    yearlyPrice: 790,
    popular: false,
    features: [
      "Everything in Professional",
      "Unlimited automated applications",
      "AI-powered interview coaching",
      "Personal career advisor",
      "Premium resume templates",
      "LinkedIn profile optimization",
      "Exclusive job opportunities",
      "White-glove onboarding",
      "Phone support",
      "Custom integrations",
    ],
    limitations: [],
    cta: "Start Free Trial",
    ctaLink: "/auth/register?plan=premium",
  },
];

const faqs = [
  {
    question: "What's included in the free trial?",
    answer: "All paid plans include a 14-day free trial with full access to all features. No credit card required to start.",
  },
  {
    question: "Can I change plans anytime?",
    answer: "Yes, you can upgrade, downgrade, or cancel your plan at any time from your account settings. Changes take effect immediately.",
  },
  {
    question: "How does automated application work?",
    answer: "Our AI reviews job postings, matches them to your profile, customizes your application materials, and submits applications on your behalf while keeping you informed.",
  },
  {
    question: "Is there a contract or commitment?",
    answer: "No contracts required. All plans are month-to-month or annual (with discount) and you can cancel anytime.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, MasterCard, American Express) and PayPal. All payments are processed securely.",
  },
  {
    question: "Do you offer refunds?",
    answer: "Yes, we offer a 30-day money-back guarantee. If you're not satisfied, contact us for a full refund.",
  },
];

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <Layout
      title="Pricing - JobGenie AI Job Search Plans"
      description="Choose the perfect JobGenie plan for your job search needs. Free plan available with premium features for serious job seekers."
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
              Simple, Transparent Pricing
            </h1>
            <p className="body-large text-gray-600 mb-8">
              Choose the plan that fits your job search needs. Start free and upgrade as you grow.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  billingCycle === 'yearly'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Yearly
                <span className="ml-1 text-green-600 text-xs">Save 17%</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl shadow-soft p-8 ${
                  plan.popular ? 'ring-2 ring-primary-500' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-medium flex items-center space-x-1">
                      <StarIcon className="w-4 h-4" />
                      <span>Most Popular</span>
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {plan.description}
                  </p>

                  <div className="mb-6">
                    <div className="flex items-center justify-center">
                      <span className="text-5xl font-bold text-gray-900">
                        ${billingCycle === 'monthly' ? plan.monthlyPrice : Math.floor(plan.yearlyPrice / 12)}
                      </span>
                      <span className="text-gray-600 ml-2">
                        /{billingCycle === 'monthly' ? 'month' : 'month'}
                      </span>
                    </div>
                    {billingCycle === 'yearly' && plan.yearlyPrice > 0 && (
                      <p className="text-sm text-green-600 mt-2">
                        Billed ${plan.yearlyPrice} annually
                      </p>
                    )}
                  </div>

                  <a
                    href={plan.ctaLink}
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-primary-500 to-purple-600 text-white hover:from-primary-600 hover:to-purple-700'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900 flex items-center">
                    <CheckIcon className="w-5 h-5 text-green-500 mr-2" />
                    What's included:
                  </h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.limitations.length > 0 && (
                    <div className="pt-4 border-t border-gray-100">
                      <h4 className="font-semibold text-gray-900 flex items-center mb-3">
                        <XMarkIcon className="w-5 h-5 text-gray-400 mr-2" />
                        Limitations:
                      </h4>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, limitIndex) => (
                          <li key={limitIndex} className="flex items-start space-x-3">
                            <XMarkIcon className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-600 text-sm">{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <RocketLaunchIcon className="w-16 h-16 text-primary-600 mx-auto mb-6" />
            <h2 className="heading-2 text-gray-900 mb-4">
              Need Something Custom?
            </h2>
            <p className="body-large text-gray-600 mb-8">
              Looking for enterprise features, team management, or custom integrations? 
              We'd love to build a solution that fits your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="btn-primary px-8 py-4"
              >
                Contact Sales
              </a>
              <a
                href="/demo"
                className="btn-outline px-8 py-4"
              >
                Schedule Demo
              </a>
            </div>
          </motion.div>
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
              Got questions? We have answers about our pricing and plans.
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

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-purple-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SparklesIcon className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="heading-2 text-white mb-4">
              Ready to Accelerate Your Career?
            </h2>
            <p className="body-large text-blue-100 mb-8">
              Join thousands of professionals who have found their dream jobs with JobGenie.
            </p>
            
            <a
              href="/auth/register"
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-all duration-200"
            >
              Start Your Free Trial
            </a>
            
            <p className="text-blue-200 text-sm mt-6">
              14-day free trial • No credit card required • Cancel anytime
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}