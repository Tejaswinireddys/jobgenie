import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import {
  CalendarDaysIcon,
  ClockIcon,
  UserIcon,
  ArrowRightIcon,
  TagIcon,
} from '@heroicons/react/24/outline';

const blogPosts = [
  {
    id: 1,
    title: "10 AI Tools That Will Transform Your Job Search in 2024",
    excerpt: "Discover the latest AI-powered tools and platforms that are revolutionizing how job seekers find opportunities and stand out to employers.",
    author: "Sarah Chen",
    date: "2024-01-15",
    readTime: "8 min read",
    category: "Career Tips",
    image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: 2,
    title: "The Future of Remote Work: What Job Seekers Need to Know",
    excerpt: "Remote work is here to stay. Learn how to position yourself for remote opportunities and what skills employers are looking for.",
    author: "Michael Rodriguez",
    date: "2024-01-12",
    readTime: "6 min read",
    category: "Remote Work",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Resume Optimization: How to Beat ATS Systems",
    excerpt: "Master the art of crafting ATS-friendly resumes that get past automated screening systems and into human hands.",
    author: "Emily Johnson",
    date: "2024-01-10",
    readTime: "5 min read",
    category: "Resume Tips",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    title: "Salary Negotiation Strategies That Actually Work",
    excerpt: "Learn proven techniques to negotiate better compensation packages and maximize your earning potential in any role.",
    author: "David Park",
    date: "2024-01-08",
    readTime: "7 min read",
    category: "Salary",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    title: "Interview Preparation: Common Questions and Expert Answers",
    excerpt: "Prepare for your next interview with our comprehensive guide to the most frequently asked questions and how to answer them.",
    author: "Lisa Wong",
    date: "2024-01-05",
    readTime: "10 min read",
    category: "Interview Tips",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    title: "Building Your Professional Network in the Digital Age",
    excerpt: "Discover effective strategies for building meaningful professional relationships online and offline to advance your career.",
    author: "James Miller",
    date: "2024-01-03",
    readTime: "6 min read",
    category: "Networking",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
];

const categories = [
  "All Posts",
  "Career Tips", 
  "Remote Work",
  "Resume Tips",
  "Salary",
  "Interview Tips",
  "Networking",
];

export default function BlogPage() {
  return (
    <Layout
      title="JobGenie Blog - Career Insights & Job Search Tips"
      description="Stay updated with the latest career advice, job search strategies, and industry insights from JobGenie's expert team."
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-purple-50 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="heading-1 text-gray-900 mb-6">
              Career Insights & Tips
            </h1>
            <p className="body-large text-gray-600 max-w-2xl mx-auto">
              Stay ahead in your career with expert advice, industry insights, and proven strategies 
              to land your dream job faster.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      {blogPosts.filter(post => post.featured).map((post, index) => (
        <section key={post.id} className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:grid lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-6">
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-80 object-cover rounded-xl"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 lg:mt-0 lg:col-span-6 flex flex-col justify-center">
                <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
                  <TagIcon className="w-4 h-4" />
                  <span>{post.category}</span>
                </div>
                
                <h2 className="heading-2 text-gray-900 mb-4">
                  {post.title}
                </h2>
                
                <p className="body-large text-gray-600 mb-6">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <UserIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CalendarDaysIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <ClockIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{post.readTime}</span>
                    </div>
                  </div>
                </div>
                
                <a
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
                >
                  <span>Read Full Article</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Category Filter */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  index === 0 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.filter(post => !post.featured).map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-2 py-1 rounded text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-2">
                      <UserIcon className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <ClockIcon className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                    <a
                      href={`/blog/${post.id}`}
                      className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center space-x-1"
                    >
                      <span>Read More</span>
                      <ArrowRightIcon className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-purple-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2 text-white mb-4">
              Stay Updated with Career Insights
            </h2>
            <p className="body-large text-blue-100 mb-8">
              Get the latest job search tips, career advice, and industry insights delivered to your inbox.
            </p>
            
            <div className="max-w-md mx-auto flex space-x-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border-0 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white/50"
              />
              <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-colors duration-200">
                Subscribe
              </button>
            </div>
            
            <p className="text-blue-200 text-sm mt-4">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}