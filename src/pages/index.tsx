import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import { 
  SparklesIcon, 
  RocketLaunchIcon, 
  ChartBarIcon, 
  ShieldCheckIcon,
  CheckIcon,
  StarIcon,
  PlayIcon,
  SunIcon,
  MoonIcon,
  ArrowRightIcon,
  BoltIcon,
  CpuChipIcon,
  GlobeAltIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  MicrophoneIcon,
  CommandLineIcon,
  EyeIcon,
  HeartIcon,
  FireIcon,
  LightBulbIcon,
  TrophyIcon,
  ClockIcon,
  ChatBubbleLeftRightIcon,
  UserPlusIcon,
  ArrowTrendingUpIcon,
  BeakerIcon,
  PuzzlePieceIcon,
  WrenchScrewdriverIcon,
  MagnifyingGlassIcon,
  DocumentTextIcon,
  CalendarDaysIcon,
  BellIcon,
  Cog6ToothIcon,
  XMarkIcon,
  Bars3Icon
} from '@heroicons/react/24/outline';
import Layout from '@/components/layout/Layout';

// Enhanced Features with Better Colors
const features = [
  {
    name: 'AI-Powered Job Matching',
    description: 'Advanced machine learning algorithms analyze your profile, skills, and preferences to find perfect job matches with 95%+ accuracy.',
    icon: CpuChipIcon,
    gradient: 'from-blue-500 to-cyan-500',
    stats: '95% Match Accuracy',
    color: 'blue'
  },
  {
    name: 'Automated Applications',
    description: 'Apply to hundreds of jobs automatically with AI-customized resumes and cover letters tailored to each position.',
    icon: RocketLaunchIcon,
    gradient: 'from-purple-500 to-pink-500',
    stats: '10x Faster Applications',
    color: 'purple'
  },
  {
    name: 'Smart Analytics Dashboard',
    description: 'Track your job search progress with real-time insights, success metrics, and personalized recommendations.',
    icon: ChartBarIcon,
    gradient: 'from-green-500 to-emerald-500',
    stats: 'Real-time Insights',
    color: 'green'
  },
  {
    name: 'Enterprise-Grade Security',
    description: 'Bank-level encryption, GDPR compliance, and SOC 2 certification keep your personal data completely secure.',
    icon: ShieldCheckIcon,
    gradient: 'from-orange-500 to-red-500',
    stats: 'SOC 2 Certified',
    color: 'orange'
  },
  {
    name: 'Voice-Controlled Interface',
    description: 'Navigate and apply to jobs using natural voice commands. Perfect for multitasking and accessibility.',
    icon: MicrophoneIcon,
    gradient: 'from-indigo-500 to-purple-500',
    stats: 'Voice Commands',
    color: 'indigo'
  },
  {
    name: 'Smart Resume Builder',
    description: 'AI-powered resume optimization with ATS compatibility scoring and industry-specific templates.',
    icon: DocumentTextIcon,
    gradient: 'from-cyan-500 to-blue-500',
    stats: 'ATS Optimized',
    color: 'cyan'
  }
];

// Enhanced Stats with Better Colors
const stats = [
  { 
    id: 1, 
    name: 'Applications Automated', 
    value: '50,000+', 
    icon: BriefcaseIcon,
    description: 'Jobs applied to automatically',
    trend: '+25% this month'
  },
  { 
    id: 2, 
    name: 'Successful Placements', 
    value: '12,000+', 
    icon: TrophyIcon,
    description: 'Users landed dream jobs',
    trend: '+40% success rate'
  },
  { 
    id: 3, 
    name: 'Time Saved Weekly', 
    value: '40 hrs', 
    icon: ClockIcon,
    description: 'Average time saved per user',
    trend: 'vs manual applications'
  },
  { 
    id: 4, 
    name: 'AI Match Accuracy', 
    value: '95%', 
    icon: SparklesIcon,
    description: 'Perfect job matches',
    trend: 'Industry leading'
  }
];

// Enhanced Testimonials with Better Colors
const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Senior Software Engineer',
    company: 'Google',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80',
    content: 'JobGenie helped me land my dream job at Google in just 2 weeks. The AI matching was incredibly accurate and saved me 30+ hours of manual applications.',
    rating: 5,
    verified: true,
    timeSaved: '30 hours',
    jobTitle: 'Senior Software Engineer'
  },
  {
    id: 2,
    name: 'Michael Rodriguez',
    role: 'Product Marketing Manager',
    company: 'Meta',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    content: 'My application response rate increased by 300% after using JobGenie\'s AI-powered resume optimization. Got 5 interview calls in the first week!',
    rating: 5,
    verified: true,
    timeSaved: '25 hours',
    jobTitle: 'Product Marketing Manager'
  },
  {
    id: 3,
    name: 'Emily Johnson',
    role: 'UX Designer',
    company: 'Apple',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    content: 'Saved me 40+ hours and got me 3 job offers! The voice interface made it so easy to apply while commuting. Exceeded all expectations.',
    rating: 5,
    verified: true,
    timeSaved: '40 hours',
    jobTitle: 'UX Designer'
  }
];

// Enhanced Pricing with Better Colors
const pricingPlans = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      '5 applications per month',
      'Basic AI job matching',
      'Standard resume templates',
      'Email support',
      'Basic analytics'
    ],
    cta: 'Start Free',
    popular: false,
    color: 'gray',
    icon: '🚀'
  },
  {
    name: 'Professional',
    price: '$29',
    period: 'per month',
    description: 'Best for active job seekers',
    features: [
      'Unlimited applications',
      'Advanced AI matching (95% accuracy)',
      'Premium resume templates',
      'ATS optimization',
      'Interview scheduling',
      'Priority support',
      'Market insights & trends',
      'Voice interface access'
    ],
    cta: 'Start Professional',
    popular: true,
    color: 'blue',
    icon: '⚡',
    savings: 'Save 40% annually'
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: 'per month',
    description: 'For professionals and teams',
    features: [
      'Everything in Professional',
      'Bulk operations & team management',
      'Advanced analytics & reporting',
      'API access & integrations',
      'Custom AI training',
      'Dedicated success manager',
      'SLA guarantee (99.9% uptime)',
      'White-label options'
    ],
    cta: 'Contact Sales',
    popular: false,
    color: 'purple',
    icon: '🏢'
  }
];

// Modern Hero Section Component with Better Colors
const HeroSection = ({ darkMode, toggleDarkMode }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isTyping, setIsTyping] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  
  const heroTexts = [
    "Find Your Dream Job",
    "Land Your Perfect Role", 
    "Accelerate Your Career",
    "Transform Your Future"
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const typeText = () => {
      const currentFullText = heroTexts[textIndex];
      if (isTyping) {
        if (currentText.length < currentFullText.length) {
          setCurrentText(currentFullText.slice(0, currentText.length + 1));
        } else {
          setTimeout(() => setIsTyping(false), 2000);
        }
      } else {
        if (currentText.length > 0) {
          setCurrentText(currentText.slice(0, -1));
        } else {
          setTextIndex((prev) => (prev + 1) % heroTexts.length);
          setIsTyping(true);
        }
      }
    };

    const timer = setTimeout(typeText, isTyping ? 100 : 50);
    return () => clearTimeout(timer);
  }, [currentText, isTyping, textIndex, heroTexts]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 text-white">
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-teal-900/20 to-cyan-900/20"></div>
        
        {/* Floating 3D Elements with Better Colors */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-sky-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 0.8, 1],
            rotate: [360, 180, 0],
            x: [0, -50, 0],
            y: [0, 30, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      </div>

      {/* Mouse Follower */}
      <motion.div
        className="fixed w-4 h-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full pointer-events-none z-10 mix-blend-difference"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
      />

      {/* Dark Mode Toggle */}
      <motion.button
        onClick={toggleDarkMode}
        className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <AnimatePresence mode="wait">
          {darkMode ? (
            <motion.div
              key="sun"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <SunIcon className="w-5 h-5 text-yellow-400" />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <MoonIcon className="w-5 h-5 text-slate-300" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
        <div className="text-center">
          {/* Main Headline with Typing Animation */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-16"
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 leading-none">
              <span className="block text-white mb-4">Find Your</span>
              <motion.span 
                className="block bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent"
                initial={{ backgroundPosition: "0% 50%" }}
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                {currentText}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block w-1 h-20 bg-gradient-to-b from-emerald-400 to-cyan-400 ml-2"
                />
              </motion.span>
            </h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              AI-powered job matching, automated applications, and smart insights. 
              <span className="text-white font-semibold"> Land your perfect role 10x faster</span> than traditional methods.
            </motion.p>
          </motion.div>

          {/* CTA Buttons with Modern Design */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/auth/register"
                className="group bg-white text-black font-bold px-8 py-4 rounded-full flex items-center space-x-3 text-lg hover:bg-gray-100 transition-all duration-300 shadow-2xl"
              >
                <span>Start Your Job Search</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRightIcon className="w-5 h-5" />
                </motion.div>
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/demo"
                className="group glass-card border-2 border-white/30 text-white px-8 py-4 rounded-full flex items-center space-x-3 text-lg hover:bg-white/10 transition-all duration-300"
              >
                <PlayIcon className="w-5 h-5" />
                <span>Watch Demo</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Modern Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8, type: "spring", bounce: 0.3 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-6xl">
              <div className="glass-card rounded-3xl border border-white/10 overflow-hidden">
                <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div className="ml-4 text-sm text-gray-400">JobGenie AI Dashboard</div>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <SparklesIcon className="w-4 h-4" />
                      <span>AI Powered</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <motion.div 
                      className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 p-6 rounded-2xl border border-emerald-500/30 hover:border-emerald-400/50 transition-all duration-300"
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <BriefcaseIcon className="w-8 h-8 text-emerald-400" />
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <SparklesIcon className="w-5 h-5 text-emerald-300" />
                        </motion.div>
                      </div>
                      <div className="text-3xl font-bold text-white mb-2">47</div>
                      <div className="text-emerald-300 text-sm">Applications Sent</div>
                      <div className="text-xs text-emerald-400 mt-1">+12 this week</div>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-gradient-to-br from-teal-500/20 to-teal-600/20 p-6 rounded-2xl border border-teal-500/30 hover:border-teal-400/50 transition-all duration-300"
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <CalendarDaysIcon className="w-8 h-8 text-teal-400" />
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <BellIcon className="w-5 h-5 text-teal-300" />
                        </motion.div>
                      </div>
                      <div className="text-3xl font-bold text-white mb-2">12</div>
                      <div className="text-teal-300 text-sm">Interviews Scheduled</div>
                      <div className="text-xs text-teal-400 mt-1">3 this week</div>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 p-6 rounded-2xl border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300"
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <ChartBarIcon className="w-8 h-8 text-cyan-400" />
                        <motion.div
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <TrophyIcon className="w-5 h-5 text-cyan-300" />
                        </motion.div>
                      </div>
                      <div className="text-3xl font-bold text-white mb-2">95%</div>
                      <div className="text-cyan-300 text-sm">AI Match Score</div>
                      <div className="text-xs text-cyan-400 mt-1">Industry leading</div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Modern Features Section with Better Colors
const FeaturesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.1, once: true });

  return (
    <section ref={ref} className="py-32 bg-white text-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-5xl md:text-6xl font-black mb-8">
              Powerful <span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">AI Features</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to automate your job search and land your dream role with cutting-edge AI technology.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="card-modern p-8 h-full">
                <div className="flex items-start space-x-6">
                  <motion.div 
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360, transition: { duration: 0.5 } }}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-emerald-600 transition-colors duration-300">
                      {feature.name}
                    </h3>
                    <p className="text-lg text-gray-600 leading-relaxed mb-4">
                      {feature.description}
                    </p>
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-800">
                      {feature.stats}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Simplified Stats Section with Better Colors
const StatsSection = () => {
  return (
    <div className="py-32 bg-gradient-to-br from-slate-900 via-emerald-900 to-teal-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black mb-8">
            Trusted by <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Job Seekers</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join thousands of professionals who have accelerated their careers with JobGenie's AI-powered platform.
          </p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                bounce: 0.4
              }}
              whileHover={{ scale: 1.1 }}
              className="text-center group"
            >
              <div className="glass-card rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <stat.icon className="w-8 h-8 text-emerald-400 mx-auto mb-4" />
                <motion.div 
                  className="text-4xl lg:text-5xl font-black text-white mb-3"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    delay: index * 0.5 
                  }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-300 font-medium mb-2">
                  {stat.name}
                </div>
                <div className="text-sm text-gray-400 mb-1">
                  {stat.description}
                </div>
                <div className="text-xs text-green-400 font-semibold">
                  {stat.trend}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Modern Testimonials Section with Better Colors
const TestimonialsSection = () => {
  return (
    <section className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-black mb-8 text-black">
            What Our <span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">Users Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from professionals who transformed their job search with JobGenie's AI-powered platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card-modern p-8"
            >
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
                {testimonial.verified && (
                  <div className="ml-2 flex items-center text-xs text-green-600">
                    <CheckIcon className="w-3 h-3 mr-1" />
                    Verified
                  </div>
                )}
              </div>
              
              <p className="text-lg mb-8 text-gray-700 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-bold text-black">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-green-600">
                    {testimonial.timeSaved} saved
                  </div>
                  <div className="text-xs text-gray-500">
                    {testimonial.jobTitle}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Modern Pricing Section with Better Colors
const PricingSection = () => {
  return (
    <section id="pricing" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-black mb-8 text-black">
            Choose Your <span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">Plan</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Start free and upgrade as your job search accelerates with AI-powered automation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`relative card-modern p-8 border-2 transition-all duration-300 ${
                plan.popular ? 'border-emerald-500 shadow-2xl scale-105' : 'border-gray-200 hover:border-gray-300 shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <div className="text-4xl mb-4">{plan.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-black">
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <span className="text-5xl font-black text-black">
                    {plan.price}
                  </span>
                  <span className="text-gray-600">/{plan.period}</span>
                </div>
                <p className="text-gray-600 mb-2">
                  {plan.description}
                </p>
                {plan.savings && (
                  <div className="text-sm text-green-600 font-semibold">
                    {plan.savings}
                  </div>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center space-x-3">
                    <CheckIcon className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.name === 'Starter' ? '/auth/register' : '/auth/register?plan=' + plan.name.toLowerCase()}
                className={`block w-full text-center py-4 px-8 rounded-full font-bold text-lg transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:from-emerald-600 hover:to-cyan-600'
                    : 'bg-gray-100 text-black hover:bg-gray-200'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Modern CTA Section with Better Colors
const CTASection = () => {
  return (
    <section className="py-32 bg-gradient-to-br from-slate-900 via-emerald-900 to-teal-900 text-white">
      <div className="max-w-5xl mx-auto text-center px-6 lg:px-8">
        <motion.h2 
          className="text-5xl md:text-6xl font-black mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Ready to <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Transform</span> Your Job Search?
        </motion.h2>
        
        <motion.p 
          className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Join thousands of professionals finding better jobs faster with AI-powered automation and smart insights.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/auth/register"
              className="bg-white text-black font-bold px-8 py-4 rounded-full flex items-center space-x-3 text-lg hover:bg-gray-100 transition-all duration-300 shadow-2xl"
            >
              <span>Get Started Free</span>
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/contact"
              className="glass-card border-2 border-white/30 text-white px-8 py-4 rounded-full text-lg hover:bg-white/10 transition-all duration-300"
            >
              Contact Sales
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Main Homepage Component
export default function HomePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <Layout
      title="JobGenie - AI-Powered Job Search Automation"
      description="Find your dream job faster with JobGenie's AI-powered job matching, automated applications, and smart career insights. Join 50,000+ successful job seekers."
    >
      <div className={darkMode ? 'dark' : ''}>
        <HeroSection darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <FeaturesSection />
        <StatsSection />
        <TestimonialsSection />
        <PricingSection />
        <CTASection />
      </div>
    </Layout>
  );
}