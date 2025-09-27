import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import {
  SparklesIcon,
  UserGroupIcon,
  TrophyIcon,
  HeartIcon,
  RocketLaunchIcon,
  BoltIcon,
} from '@heroicons/react/24/outline';

const stats = [
  { id: 1, name: 'Job Seekers Helped', value: '50,000+' },
  { id: 2, name: 'Successful Placements', value: '12,000+' },
  { id: 3, name: 'Partner Companies', value: '500+' },
  { id: 4, name: 'Countries Served', value: '25+' },
];

const values = [
  {
    name: 'Innovation First',
    description: 'We use cutting-edge AI and automation to solve real problems in job searching.',
    icon: BoltIcon,
  },
  {
    name: 'User-Centric',
    description: 'Every feature is designed with job seekers in mind, making their journey smoother.',
    icon: HeartIcon,
  },
  {
    name: 'Transparency',
    description: 'We believe in honest communication and clear processes throughout your job search.',
    icon: SparklesIcon,
  },
  {
    name: 'Success Focused',
    description: 'Your success is our success. We measure our value by the jobs you land.',
    icon: TrophyIcon,
  },
];

const team = [
  {
    name: 'Sarah Chen',
    role: 'CEO & Co-founder',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
    bio: 'Former VP of Engineering at LinkedIn with 15+ years in recruitment tech.',
  },
  {
    name: 'Michael Rodriguez',
    role: 'CTO & Co-founder',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    bio: 'AI/ML expert with 12+ years building scalable systems at Google and Meta.',
  },
  {
    name: 'Emily Johnson',
    role: 'Head of Product',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    bio: 'Product leader from Uber with expertise in user experience and growth.',
  },
];

export default function AboutPage() {
  return (
    <Layout
      title="About JobGenie - Revolutionizing Job Search with AI"
      description="Learn about JobGenie's mission to help job seekers find their dream jobs faster using AI-powered automation and smart matching."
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
              Revolutionizing Job Search
              <span className="block gradient-text">One AI at a Time</span>
            </h1>
            <p className="body-large text-gray-600 max-w-3xl mx-auto mb-8">
              JobGenie was born from a simple idea: job searching shouldn't be a full-time job. 
              We're using AI to make finding your dream role faster, smarter, and more successful.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/auth/register" className="btn-primary text-lg px-8 py-4">
                Start Your Journey
              </a>
              <a href="/demo" className="btn-outline text-lg px-8 py-4">
                See How It Works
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
                key={stat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">
                  {stat.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-2 text-gray-900 mb-6">Our Story</h2>
            <div className="text-left space-y-6 text-gray-700">
              <p className="body-large">
                In 2023, our founders experienced the frustration of modern job searching firsthand. 
                Spending countless hours on applications, getting lost in ATS systems, and struggling 
                to stand out among thousands of candidates became the norm.
              </p>
              <p className="body-large">
                We knew there had to be a better way. With backgrounds in AI, recruitment, and product 
                development, we set out to build the job search platform we wished existed – one that 
                does the heavy lifting while you focus on what matters most: preparing for your next role.
              </p>
              <p className="body-large">
                Today, JobGenie helps thousands of professionals find better opportunities faster, 
                proving that the right technology can transform one of life's most stressful experiences 
                into an efficient, successful journey.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-2 text-gray-900 mb-4">Our Values</h2>
            <p className="body-large text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do and every decision we make.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <value.icon className="w-6 h-6 text-primary-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {value.name}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-2 text-gray-900 mb-4">Meet Our Team</h2>
            <p className="body-large text-gray-600 max-w-2xl mx-auto">
              The passionate people behind JobGenie's mission to transform job searching.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-soft overflow-hidden"
              >
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {person.name}
                  </h3>
                  <p className="text-primary-600 font-medium mb-3">
                    {person.role}
                  </p>
                  <p className="text-gray-600">
                    {person.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-purple-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <RocketLaunchIcon className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="heading-2 text-white mb-6">Our Mission</h2>
            <p className="body-large text-blue-100 mb-8">
              To empower every job seeker with AI-driven tools that make finding great opportunities 
              effortless, efficient, and successful. We believe everyone deserves to love what they do 
              and work where they thrive.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/auth/register"
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-all duration-200"
              >
                Join Our Mission
              </a>
              <a
                href="/contact"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-lg transition-all duration-200"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}