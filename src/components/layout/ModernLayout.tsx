import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bars3Icon,
  XMarkIcon,
  SunIcon,
  MoonIcon,
  SparklesIcon,
  UserIcon,
  Cog6ToothIcon,
  BellIcon,
  ChatBubbleLeftRightIcon,
  MagnifyingGlassIcon,
  HomeIcon,
  BriefcaseIcon,
  ChartBarIcon,
  UserGroupIcon,
  DocumentTextIcon,
  HeartIcon,
  FireIcon,
  TrophyIcon,
  RocketLaunchIcon,
  CpuChipIcon,
  ShieldCheckIcon,
  MicrophoneIcon,
  CommandLineIcon,
  EyeIcon,
  LightBulbIcon,
  BeakerIcon,
  PuzzlePieceIcon,
  WrenchScrewdriverIcon,
  CalendarDaysIcon,
  CurrencyDollarIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  GlobeAltIcon,
  ArrowRightIcon,
  PlayIcon,
  StarIcon,
  CheckIcon,
  BoltIcon,
  ArrowTrendingUpIcon,
  UserPlusIcon,
  ChatBubbleLeftRightIcon as ChatIcon,
  BellIcon as NotificationIcon,
  Cog6ToothIcon as SettingsIcon,
  MagnifyingGlassIcon as SearchIcon,
  HomeIcon as HomeIconAlt,
  BriefcaseIcon as JobIcon,
  ChartBarIcon as AnalyticsIcon,
  UserGroupIcon as TeamIcon,
  DocumentTextIcon as DocumentIcon,
  HeartIcon as HeartIconAlt,
  FireIcon as FireIconAlt,
  TrophyIcon as TrophyIconAlt,
  RocketLaunchIcon as RocketIcon,
  CpuChipIcon as ChipIcon,
  ShieldCheckIcon as ShieldIcon,
  MicrophoneIcon as MicIcon,
  CommandLineIcon as TerminalIcon,
  EyeIcon as EyeIconAlt,
  LightBulbIcon as BulbIcon,
  BeakerIcon as BeakerIconAlt,
  PuzzlePieceIcon as PuzzleIcon,
  WrenchScrewdriverIcon as WrenchIcon,
  CalendarDaysIcon as CalendarIcon,
  CurrencyDollarIcon as MoneyIcon,
  AcademicCapIcon as CapIcon,
  BuildingOfficeIcon as BuildingIcon,
  GlobeAltIcon as GlobeIcon,
  ArrowRightIcon as ArrowIcon,
  PlayIcon as PlayIconAlt,
  StarIcon as StarIconAlt,
  CheckIcon as CheckIconAlt,
  BoltIcon as BoltIconAlt,
  ArrowTrendingUpIcon as TrendIcon,
  UserPlusIcon as UserPlusIconAlt
} from '@heroicons/react/24/outline';

interface ModernLayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  className?: string;
}

const ModernLayout: React.FC<ModernLayoutProps> = ({
  children,
  title = "JobGenie - AI-Powered Job Search",
  description = "Find your dream job faster with AI-powered automation",
  className = ""
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setDarkMode(savedTheme === 'dark');
    } else {
      setDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navigationItems = [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'Jobs', href: '/jobs', icon: BriefcaseIcon },
    { name: 'Analytics', href: '/analytics', icon: ChartBarIcon },
    { name: 'Resume', href: '/resume', icon: DocumentTextIcon },
    { name: 'AI Assistant', href: '/chatbot', icon: CpuChipIcon },
    { name: 'Settings', href: '/settings', icon: Cog6ToothIcon },
  ];

  const quickActions = [
    { name: 'Find Jobs', href: '/jobs', icon: MagnifyingGlassIcon, color: 'blue' },
    { name: 'AI Match', href: '/ai-match', icon: SparklesIcon, color: 'purple' },
    { name: 'Voice Search', href: '/voice', icon: MicrophoneIcon, color: 'green' },
    { name: 'Analytics', href: '/analytics', icon: ChartBarIcon, color: 'orange' },
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''} ${className}`}>
      {/* Modern Navigation */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200/20 dark:border-gray-700/20' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <motion.div
                className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <SparklesIcon className="w-6 h-6 text-white" />
              </motion.div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                JobGenie
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                    router.pathname === item.href
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              {/* Dark Mode Toggle */}
              <motion.button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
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
                      <SunIcon className="w-5 h-5 text-yellow-500" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <MoonIcon className="w-5 h-5 text-gray-600" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Notifications */}
              <motion.button
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <BellIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </motion.button>

              {/* Chat Assistant */}
              <motion.button
                className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChatBubbleLeftRightIcon className="w-5 h-5" />
              </motion.button>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMenu}
                className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                <AnimatePresence mode="wait">
                  {isMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <XMarkIcon className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Bars3Icon className="w-6 h-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-gray-700"
            >
              <div className="px-4 py-6 space-y-4">
                {navigationItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                        router.pathname === item.href
                          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Main Content */}
      <main className="pt-16">
        {children}
      </main>

      {/* Quick Actions Floating Panel */}
      <motion.div
        className="fixed bottom-6 right-6 z-40"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="glass-card p-4 rounded-2xl border border-white/20">
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={action.href}
                  className={`flex flex-col items-center space-y-2 p-3 rounded-xl transition-all duration-200 hover:bg-white/10 ${
                    action.color === 'blue' ? 'hover:bg-blue-500/10' :
                    action.color === 'purple' ? 'hover:bg-purple-500/10' :
                    action.color === 'green' ? 'hover:bg-green-500/10' :
                    'hover:bg-orange-500/10'
                  }`}
                >
                  <action.icon className={`w-6 h-6 ${
                    action.color === 'blue' ? 'text-blue-400' :
                    action.color === 'purple' ? 'text-purple-400' :
                    action.color === 'green' ? 'text-green-400' :
                    'text-orange-400'
                  }`} />
                  <span className="text-xs font-medium text-white">
                    {action.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Voice Interface Indicator */}
      <motion.div
        className="fixed bottom-6 left-6 z-40"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="glass-card p-4 rounded-2xl border border-white/20">
          <div className="flex items-center space-x-3">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-3 h-3 bg-green-400 rounded-full"
            />
            <span className="text-sm font-medium text-white">
              Voice Ready
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ModernLayout;