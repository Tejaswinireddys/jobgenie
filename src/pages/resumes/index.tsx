import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import Layout from '@/components/layout/Layout';
import { useRequireAuth } from '@/hooks/useAuth';
import api from '@/lib/api';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

// Inline icon components
const DocumentTextIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const PlusIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

const EyeIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const PencilIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

const TrashIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const StarIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

export default function ResumesPage() {
  const { user } = useRequireAuth();
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Fetch resumes
  const { data: resumesData, isLoading, refetch } = useQuery({
    queryKey: ['resumes'],
    queryFn: () => api.getResumes({ includeMaster: true }),
    enabled: !!user,
  });

  const resumes = resumesData?.data || [];
  const masterResume = resumes.find((resume: any) => resume.is_master);
  const customResumes = resumes.filter((resume: any) => !resume.is_master);

  const handleCreateResume = () => {
    setShowCreateModal(true);
  };

  const handleDeleteResume = async (resumeId: string) => {
    if (confirm('Are you sure you want to delete this resume?')) {
      try {
        await api.deleteResume(resumeId);
        refetch();
      } catch (error) {
        console.error('Failed to delete resume:', error);
      }
    }
  };

  return (
    <Layout
      title="Resumes - JobGenie"
      description="Create and manage your professional resumes"
      showSidebar={true}
      requireAuth={true}
    >
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <motion.h1 
                  className="heading-2 text-gray-900 mb-4"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  Resumes
                </motion.h1>
                <motion.p 
                  className="text-gray-600"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  Create and manage your professional resumes
                </motion.p>
              </div>
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                onClick={handleCreateResume}
                className="btn-primary flex items-center space-x-2"
              >
                <PlusIcon className="w-5 h-5" />
                <span>Create Resume</span>
              </motion.button>
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" text="Loading resumes..." />
            </div>
          ) : (
            <div className="space-y-8">
              {/* Master Resume */}
              {masterResume && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="glass-card p-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <StarIcon className="w-6 h-6 text-yellow-500" />
                      <h2 className="heading-4 text-gray-900">Master Resume</h2>
                    </div>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                      Primary
                    </span>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {masterResume.title || 'My Professional Resume'}
                        </h3>
                        <p className="text-gray-600 mb-4">
                          Your comprehensive resume with all your experience, skills, and achievements.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>Created: {new Date(masterResume.created_at).toLocaleDateString()}</span>
                          <span>Updated: {new Date(masterResume.updated_at).toLocaleDateString()}</span>
                          {masterResume.ats_score && (
                            <span>ATS Score: {masterResume.ats_score}%</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="ml-6 flex space-x-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <EyeIcon className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <PencilIcon className="w-5 h-5" />
                        </button>
                        <button className="btn-outline text-sm px-3 py-1">
                          Download
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Custom Resumes */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="glass-card p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="heading-4 text-gray-900">Custom Resumes</h2>
                  <span className="text-sm text-gray-500">{customResumes.length} resumes</span>
                </div>
                
                {customResumes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {customResumes.map((resume: any, index: number) => (
                      <motion.div
                        key={resume.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="font-semibold text-gray-900 line-clamp-1">
                            {resume.title}
                          </h3>
                          <button
                            onClick={() => handleDeleteResume(resume.id)}
                            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                          {resume.customization_summary || 'Customized resume for specific job applications.'}
                        </p>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                          <span>Created: {new Date(resume.created_at).toLocaleDateString()}</span>
                          {resume.ats_score && (
                            <span className="px-2 py-1 bg-green-100 text-green-800 rounded">
                              {resume.ats_score}% ATS
                            </span>
                          )}
                        </div>
                        
                        <div className="flex space-x-2">
                          <button className="flex-1 btn-outline text-sm py-1">
                            <EyeIcon className="w-4 h-4 inline mr-1" />
                            View
                          </button>
                          <button className="flex-1 btn-primary text-sm py-1">
                            Download
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <DocumentTextIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No custom resumes yet</h3>
                    <p className="text-gray-500 mb-6">
                      Create job-specific resumes to improve your application success rate
                    </p>
                    <button
                      onClick={handleCreateResume}
                      className="btn-primary"
                    >
                      Create Your First Resume
                    </button>
                  </div>
                )}
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="glass-card p-6"
              >
                <h2 className="heading-4 text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow text-left">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <DocumentTextIcon className="w-4 h-4 text-blue-600" />
                      </div>
                      <span className="font-medium text-gray-900">Upload Resume</span>
                    </div>
                    <p className="text-sm text-gray-600">Upload an existing resume to get started</p>
                  </button>
                  
                  <button className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow text-left">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <StarIcon className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="font-medium text-gray-900">Optimize Resume</span>
                    </div>
                    <p className="text-sm text-gray-600">Get AI-powered suggestions to improve your resume</p>
                  </button>
                  
                  <button className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow text-left">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                        <PencilIcon className="w-4 h-4 text-purple-600" />
                      </div>
                      <span className="font-medium text-gray-900">Create Template</span>
                    </div>
                    <p className="text-sm text-gray-600">Build a resume from scratch with our templates</p>
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}