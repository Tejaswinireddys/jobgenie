import { ReactNode, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';
import LoadingSpinner from '../ui/LoadingSpinner';
import SEO from '../ui/SEO';
import SimpleChatbot from '../chatbot/SimpleChatbot';
import AIStatusIndicator from '../ai/AIStatusIndicator';
import VoiceInterface from '../ai/VoiceInterface';
import RealAIJobSearch from '../ai/RealAIJobSearch';
import FloatingActionButtons from '../ai/FloatingActionButtons';
import {
  ChatBubbleLeftRightIcon,
  SparklesIcon,
  CpuChipIcon,
  MicrophoneIcon,
  BellIcon,
  UserIcon,
  Cog6ToothIcon,
  HomeIcon,
  BriefcaseIcon,
  ChartBarIcon,
  DocumentTextIcon,
  UserGroupIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  CurrencyDollarIcon,
  CalendarDaysIcon,
  WrenchScrewdriverIcon,
  PuzzlePieceIcon,
  BeakerIcon,
  CommandLineIcon,
  ShieldCheckIcon,
  MagnifyingGlassIcon,
  GlobeAltIcon,
  FireIcon,
  TrophyIcon,
  BoltIcon,
  ArrowTrendingUpIcon,
  UserPlusIcon,
  StarIcon,
  CheckIcon,
  HeartIcon,
  ShareIcon,
  EyeIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  VolumeUpIcon,
  VolumeOffIcon,
  AdjustmentsHorizontalIcon,
  CogIcon,
  InformationCircleIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  QuestionMarkCircleIcon,
  ChatBubbleLeftIcon,
  XMarkIcon,
  Bars3Icon,
  SunIcon,
  MoonIcon,
  ArrowRightIcon,
  LightBulbIcon,
  RocketLaunchIcon,
  PuzzlePieceIcon as PuzzleIcon,
  BeakerIcon as BeakerIconAlt,
  CommandLineIcon as TerminalIcon,
  ShieldCheckIcon as ShieldIcon,
  MagnifyingGlassIcon as SearchIcon,
  GlobeAltIcon as GlobeIcon,
  FireIcon as FireIconAlt,
  TrophyIcon as TrophyIconAlt,
  BoltIcon as BoltIconAlt,
  ArrowTrendingUpIcon as TrendIcon,
  UserPlusIcon as UserPlusIconAlt,
  StarIcon as StarIconAlt,
  CheckIcon as CheckIconAlt,
  HeartIcon as HeartIconAlt,
  ShareIcon as ShareIconAlt,
  EyeIcon as EyeIconAlt,
  PlayIcon as PlayIconAlt,
  PauseIcon as PauseIconAlt,
  StopIcon as StopIconAlt,
  SpeakerWaveIcon as SpeakerIcon,
  SpeakerXMarkIcon as SpeakerOffIcon,
  VolumeUpIcon as VolumeIcon,
  VolumeOffIcon as VolumeOffIconAlt,
  AdjustmentsHorizontalIcon as AdjustIcon,
  CogIcon as CogIconAlt,
  InformationCircleIcon as InfoIcon,
  ExclamationTriangleIcon as WarningIcon,
  CheckCircleIcon as SuccessIcon,
  XCircleIcon as ErrorIcon,
  QuestionMarkCircleIcon as QuestionIcon,
  ChatBubbleLeftIcon as ChatLeftIcon,
  XMarkIcon as CloseIcon,
  Bars3Icon as MenuIcon,
  SunIcon as SunIconAlt,
  MoonIcon as MoonIconAlt,
  ArrowRightIcon as ArrowIcon,
  LightBulbIcon as BulbIcon,
  RocketLaunchIcon as RocketIcon,
  CpuChipIcon as ChipIcon,
  BellIcon as NotificationIcon,
  UserIcon as UserIconAlt,
  Cog6ToothIcon as SettingsIcon,
  HomeIcon as HomeIconAlt,
  BriefcaseIcon as JobIcon,
  ChartBarIcon as AnalyticsIcon,
  DocumentTextIcon as DocumentIcon,
  UserGroupIcon as TeamIcon,
  BuildingOfficeIcon as BuildingIcon,
  AcademicCapIcon as CapIcon,
  CurrencyDollarIcon as MoneyIcon,
  CalendarDaysIcon as CalendarIcon,
  WrenchScrewdriverIcon as WrenchIcon
} from '@heroicons/react/24/outline';

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  showSidebar?: boolean;
  requireAuth?: boolean;
}

export default function Layout({
  children,
  title = 'JobGenie - AI-Powered Job Search Platform',
  description = 'Find your dream job with AI-powered job matching, automated applications, and smart career insights.',
  showSidebar = false,
  requireAuth = false
}: LayoutProps) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Set test authentication token for development (global)
  useEffect(() => {
    if (typeof window !== 'undefined' && !document.cookie.includes('auth_token')) {
      document.cookie = 'auth_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJiZDcyMzRjMC1mYTFlLTRlNmItYjA0YS04OWUyOWUwZjY5NjUiLCJlbWFpbCI6InRlc3RAam9iZ2VuaWUuY29tIiwic3Vic2NyaXB0aW9uVGllciI6ImZyZWUiLCJpYXQiOjE3NTg0MjY1NzcsImV4cCI6MTc1OTAzMTM3N30.obCqFOV1CyRCX7IPKJZvlIqJQZ8xhoZ3YiV4j4dMtsw; path=/; max-age=604800';
      console.log('🔑 Set test authentication token for development (global)');
    }
  }, []);

  // Only show loading for auth-required pages
  if (requireAuth && loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <LoadingSpinner size="lg" />
        </motion.div>
      </div>
    );
  }

  // Redirect to login if auth required but user not authenticated
  if (requireAuth && !user) {
    router.push('/auth/login');
    return null;
  }

  const isAuthPage = router.pathname.startsWith('/auth');
  const isLandingPage = router.pathname === '/';
  const showNavbar = !isAuthPage;
  const showFooter = isLandingPage || !requireAuth;

  return (
    <>
      <SEO
        title={title}
        description={description}
        url={`${process.env.NEXT_PUBLIC_APP_URL}${router.asPath}`}
      />

      <div className={`min-h-screen bg-white dark:bg-slate-900 flex flex-col ${isDarkMode ? 'dark' : ''}`}>
        {showNavbar && <Navbar />}
        
        <div className="flex flex-1">
          {showSidebar && user && <Sidebar />}
          
          <main className={`flex-1 ${showSidebar ? 'lg:ml-64' : ''}`}>
            <div className={`${showNavbar ? 'pt-16' : ''} ${showSidebar ? 'min-h-screen' : ''}`}>
              {children}
            </div>
          </main>
        </div>
        
        {showFooter && <Footer />}
        
        {/* AI Chatbot */}
        <SimpleChatbot 
          isOpen={isChatbotOpen} 
          onClose={() => setIsChatbotOpen(false)} 
        />

        {/* Floating Chatbot Button */}
        <motion.button
          onClick={() => {
            console.log('Chatbot button clicked, current state:', isChatbotOpen);
            setIsChatbotOpen(true);
          }}
          className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
        >
          <ChatBubbleLeftRightIcon className="w-6 h-6" />
        </motion.button>

        {/* Real AI Status Indicator */}
        <motion.div
          className="fixed bottom-6 left-6 z-40"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 }}
        >
          <AIStatusIndicator />
        </motion.div>

        {/* Real Voice Interface */}
        <motion.div
          className="fixed top-6 left-6 z-40"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
        >
          <VoiceInterface 
            onTranscript={(text) => console.log('Voice transcript:', text)}
            onCommand={(command) => console.log('Voice command:', command)}
          />
        </motion.div>

        {/* Floating Action Buttons */}
        <FloatingActionButtons />
      </div>
    </>
  );
}