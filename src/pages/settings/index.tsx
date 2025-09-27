import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import Layout from '@/components/layout/Layout';
import { useRequireAuth } from '@/hooks/useAuth';
import api from '@/lib/api';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

// Inline icon components
const UserIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const BellIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.828 7l2.586 2.586a2 2 0 002.828 0L12 7H4.828z" />
  </svg>
);

const ShieldCheckIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const CogIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const KeyIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
  </svg>
);

const TrashIcon = (props: any) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

export default function SettingsPage() {
  const { user, logout } = useRequireAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);

  // Fetch user profile
  const { data: profileData, isLoading: profileLoading, refetch } = useQuery({
    queryKey: ['user-profile'],
    queryFn: () => api.getUserProfile(),
    enabled: !!user,
  });

  const profile = profileData?.data || user;

  const tabs = [
    { id: 'profile', label: 'Profile', icon: UserIcon },
    { id: 'notifications', label: 'Notifications', icon: BellIcon },
    { id: 'security', label: 'Security', icon: ShieldCheckIcon },
    { id: 'preferences', label: 'Preferences', icon: CogIcon },
  ];

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Handle profile update
      await refetch();
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Handle password change
    } catch (error) {
      console.error('Failed to change password:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        // Handle account deletion
        logout();
      } catch (error) {
        console.error('Failed to delete account:', error);
      }
    }
  };

  return (
    <Layout
      title="Settings - JobGenie"
      description="Manage your account settings and preferences"
      showSidebar={true}
      requireAuth={true}
    >
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <motion.h1 
              className="heading-2 text-gray-900 mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Settings
            </motion.h1>
            <motion.p 
              className="text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Manage your account settings and preferences
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="glass-card p-6">
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary-100 text-primary-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <tab.icon className="w-5 h-5" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </motion.div>

            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="lg:col-span-3"
            >
              <div className="glass-card p-6">
                {profileLoading ? (
                  <div className="flex justify-center py-12">
                    <LoadingSpinner size="lg" text="Loading settings..." />
                  </div>
                ) : (
                  <>
                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                      <div>
                        <h2 className="heading-4 text-gray-900 mb-6">Profile Information</h2>
                        <form onSubmit={handleUpdateProfile} className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                                First Name
                              </label>
                              <input
                                id="firstName"
                                type="text"
                                defaultValue={profile?.firstName || user?.firstName}
                                className="input-field"
                              />
                            </div>
                            <div>
                              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                                Last Name
                              </label>
                              <input
                                id="lastName"
                                type="text"
                                defaultValue={profile?.lastName || user?.lastName}
                                className="input-field"
                              />
                            </div>
                          </div>
                          
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                              Email Address
                            </label>
                            <input
                              id="email"
                              type="email"
                              defaultValue={profile?.email || user?.email}
                              className="input-field"
                              disabled
                            />
                            <p className="mt-1 text-sm text-gray-500">Email cannot be changed</p>
                          </div>
                          
                          <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                              Phone Number
                            </label>
                            <input
                              id="phone"
                              type="tel"
                              defaultValue={profile?.phone || user?.phone}
                              className="input-field"
                            />
                          </div>
                          
                          <div className="flex justify-end">
                            <button
                              type="submit"
                              disabled={isLoading}
                              className="btn-primary"
                            >
                              {isLoading ? 'Saving...' : 'Save Changes'}
                            </button>
                          </div>
                        </form>
                      </div>
                    )}

                    {/* Notifications Tab */}
                    {activeTab === 'notifications' && (
                      <div>
                        <h2 className="heading-4 text-gray-900 mb-6">Notification Preferences</h2>
                        <div className="space-y-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-medium text-gray-900">Email Notifications</h3>
                              <p className="text-sm text-gray-500">Receive updates about your job applications</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" className="sr-only peer" defaultChecked />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                            </label>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-medium text-gray-900">SMS Notifications</h3>
                              <p className="text-sm text-gray-500">Get text messages for urgent updates</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" className="sr-only peer" />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                            </label>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-medium text-gray-900">Push Notifications</h3>
                              <p className="text-sm text-gray-500">Receive browser notifications</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" className="sr-only peer" defaultChecked />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                            </label>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Security Tab */}
                    {activeTab === 'security' && (
                      <div>
                        <h2 className="heading-4 text-gray-900 mb-6">Security Settings</h2>
                        <div className="space-y-6">
                          <div>
                            <h3 className="font-medium text-gray-900 mb-4">Change Password</h3>
                            <form onSubmit={handleChangePassword} className="space-y-4">
                              <div>
                                <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-2">
                                  Current Password
                                </label>
                                <input
                                  id="currentPassword"
                                  type="password"
                                  className="input-field"
                                />
                              </div>
                              <div>
                                <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-2">
                                  New Password
                                </label>
                                <input
                                  id="newPassword"
                                  type="password"
                                  className="input-field"
                                />
                              </div>
                              <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                                  Confirm New Password
                                </label>
                                <input
                                  id="confirmPassword"
                                  type="password"
                                  className="input-field"
                                />
                              </div>
                              <button
                                type="submit"
                                disabled={isLoading}
                                className="btn-primary"
                              >
                                {isLoading ? 'Updating...' : 'Update Password'}
                              </button>
                            </form>
                          </div>
                          
                          <div className="border-t pt-6">
                            <h3 className="font-medium text-gray-900 mb-4">Two-Factor Authentication</h3>
                            <p className="text-sm text-gray-500 mb-4">
                              Add an extra layer of security to your account
                            </p>
                            <button className="btn-outline">
                              Enable 2FA
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Preferences Tab */}
                    {activeTab === 'preferences' && (
                      <div>
                        <h2 className="heading-4 text-gray-900 mb-6">Job Search Preferences</h2>
                        <div className="space-y-6">
                          <div>
                            <label htmlFor="jobTypes" className="block text-sm font-medium text-gray-700 mb-2">
                              Preferred Job Types
                            </label>
                            <div className="grid grid-cols-2 gap-2">
                              {['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'].map((type) => (
                                <label key={type} className="flex items-center">
                                  <input type="checkbox" className="rounded border-gray-300" defaultChecked={type === 'Full-time'} />
                                  <span className="ml-2 text-sm text-gray-700">{type}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <label htmlFor="experienceLevel" className="block text-sm font-medium text-gray-700 mb-2">
                              Experience Level
                            </label>
                            <select className="input-field">
                              <option value="entry">Entry Level</option>
                              <option value="mid" selected>Mid Level</option>
                              <option value="senior">Senior Level</option>
                              <option value="executive">Executive</option>
                            </select>
                          </div>
                          
                          <div>
                            <label htmlFor="salaryRange" className="block text-sm font-medium text-gray-700 mb-2">
                              Salary Range
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                              <input
                                type="number"
                                placeholder="Min Salary"
                                className="input-field"
                                defaultValue="50000"
                              />
                              <input
                                type="number"
                                placeholder="Max Salary"
                                className="input-field"
                                defaultValue="150000"
                              />
                            </div>
                          </div>
                          
                          <div className="flex items-center">
                            <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                            <span className="ml-2 text-sm text-gray-700">Include remote work opportunities</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Danger Zone */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-8 glass-card p-6 border-red-200"
              >
                <h2 className="heading-4 text-red-600 mb-4">Danger Zone</h2>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900">Delete Account</h3>
                    <p className="text-sm text-gray-500">
                      Permanently delete your account and all associated data
                    </p>
                  </div>
                  <button
                    onClick={handleDeleteAccount}
                    className="btn-outline border-red-300 text-red-600 hover:bg-red-50"
                  >
                    <TrashIcon className="w-4 h-4 mr-2" />
                    Delete Account
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}