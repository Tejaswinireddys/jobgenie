import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { useRequireAuth } from '@/hooks/useAuth';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import {
  UserCircleIcon,
  PencilIcon,
  CameraIcon,
  MapPinIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  PhoneIcon,
  EnvelopeIcon,
  GlobeAltIcon,
  CalendarIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  PlusIcon,
  TrashIcon,
  LinkIcon,
  EyeIcon,
  EyeSlashIcon,
  ShieldCheckIcon,
  CogIcon,
} from '@heroicons/react/24/outline';
import { UserCircleIcon as UserCircleSolid } from '@heroicons/react/24/solid';
import clsx from 'clsx';

export default function ProfilePage() {
  const { user } = useRequireAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    phone: '',
    location: '',
    bio: '',
    website: '',
    linkedin_url: '',
    github_url: '',
    portfolio_url: '',
  });
  const [experiences, setExperiences] = useState<any[]>([]);
  const [education, setEducation] = useState<any[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState('');

  const queryClient = useQueryClient();

  const { data: profileData, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: () => api.getUserProfile(),
    enabled: !!user,
  });

  useEffect(() => {
    if (profileData?.data) {
      const profile = profileData.data;
      setFormData({
        first_name: profile.first_name || '',
        last_name: profile.last_name || '',
        phone: profile.phone || '',
        location: profile.location || '',
        bio: profile.bio || '',
        website: profile.website || '',
        linkedin_url: profile.linkedin_url || '',
        github_url: profile.github_url || '',
        portfolio_url: profile.portfolio_url || '',
      });
      setExperiences(profile.experiences || []);
      setEducation(profile.education || []);
      setSkills(profile.skills || []);
    }
  }, [profileData]);

  const updateProfileMutation = useMutation({
    mutationFn: (data: any) => api.updateUserProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      setIsEditing(false);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updateData: any = {
      ...formData,
      experiences,
      education,
      skills,
    };
    
    updateProfileMutation.mutate(updateData);
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const handleAddExperience = () => {
    setExperiences([...experiences, {
      company: '',
      position: '',
      start_date: '',
      end_date: '',
      current: false,
      description: '',
    }]);
  };

  const handleRemoveExperience = (index: number) => {
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  const handleAddEducation = () => {
    setEducation([...education, {
      school: '',
      degree: '',
      field: '',
      start_date: '',
      end_date: '',
      current: false,
    }]);
  };

  const handleRemoveEducation = (index: number) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  if (isLoading) {
    return (
      <Layout
        title="Profile - JobGenie"
        description="Manage your professional profile"
        showSidebar={true}
        requireAuth={true}
      >
        <div className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 mb-8"></div>
            <div className="card p-6">
              <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
              <div className="space-y-4">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const profile = profileData?.data;

  return (
    <Layout
      title="Profile - JobGenie"
      description="Manage your professional profile"
      showSidebar={true}
      requireAuth={true}
    >
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="heading-2 text-gray-900">Profile</h1>
                <p className="mt-2 text-gray-600">
                  Manage your professional profile and preferences
                </p>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={clsx(
                  'btn-outline flex items-center space-x-2',
                  isEditing && 'bg-gray-100'
                )}
              >
                <PencilIcon className="w-4 h-4" />
                <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Basic Information */}
            <div className="card p-6 mb-8">
              <div className="flex items-center space-x-6 mb-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                    {profile?.avatar_url ? (
                      <img
                        src={profile.avatar_url}
                        alt={`${profile.first_name} ${profile.last_name}`}
                        className="w-24 h-24 rounded-full object-cover"
                      />
                    ) : (
                      <UserCircleSolid className="w-16 h-16 text-gray-400" />
                    )}
                  </div>
                  {isEditing && (
                    <button
                      type="button"
                      className="absolute bottom-0 right-0 bg-primary-600 text-white rounded-full p-2 hover:bg-primary-700"
                    >
                      <CameraIcon className="w-4 h-4" />
                    </button>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        First Name
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          className="input-field"
                          value={formData.first_name}
                          onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                        />
                      ) : (
                        <p className="text-gray-900">{profile?.first_name || 'Not provided'}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Last Name
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          className="input-field"
                          value={formData.last_name}
                          onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                        />
                      ) : (
                        <p className="text-gray-900">{profile?.last_name || 'Not provided'}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <div className="flex items-center space-x-2">
                    <EnvelopeIcon className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-900">{user?.email}</span>
                    <CheckCircleIcon className="w-4 h-4 text-green-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  {isEditing ? (
                    <div className="relative">
                      <PhoneIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="tel"
                        className="input-field pl-9"
                        placeholder="+1 (555) 123-4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <PhoneIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-900">{profile?.phone || 'Not provided'}</span>
                    </div>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  {isEditing ? (
                    <div className="relative">
                      <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        className="input-field pl-9"
                        placeholder="City, State, Country"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      />
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <MapPinIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-900">{profile?.location || 'Not provided'}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="card p-6 mb-8">
              <h3 className="heading-4 text-gray-900 mb-4">About</h3>
              {isEditing ? (
                <textarea
                  className="input-field"
                  rows={4}
                  placeholder="Tell us about yourself, your experience, and career goals..."
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                />
              ) : (
                <p className="text-gray-700">
                  {profile?.bio || 'No bio provided. Add information about your experience and career goals.'}
                </p>
              )}
            </div>

            {/* Skills */}
            <div className="card p-6 mb-8">
              <h3 className="heading-4 text-gray-900 mb-4">Skills</h3>
              
              {isEditing && (
                <div className="flex space-x-2 mb-4">
                  <input
                    type="text"
                    className="input-field flex-1"
                    placeholder="Add a skill"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="btn-outline px-4"
                  >
                    Add
                  </button>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className={clsx(
                      'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
                      isEditing 
                        ? 'bg-primary-100 text-primary-800 pr-1'
                        : 'bg-primary-100 text-primary-800'
                    )}
                  >
                    {skill}
                    {isEditing && (
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="ml-2 text-primary-600 hover:text-primary-800"
                      >
                        <TrashIcon className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                ))}
                {skills.length === 0 && (
                  <p className="text-gray-500 text-sm">No skills added yet</p>
                )}
              </div>
            </div>

            {/* Professional Experience */}
            <div className="card p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="heading-4 text-gray-900">Professional Experience</h3>
                {isEditing && (
                  <button
                    type="button"
                    onClick={handleAddExperience}
                    className="btn-outline text-sm"
                  >
                    <PlusIcon className="w-4 h-4 mr-1" />
                    Add Experience
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    {isEditing ? (
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <h4 className="text-sm font-medium text-gray-700">Experience #{index + 1}</h4>
                          <button
                            type="button"
                            onClick={() => handleRemoveExperience(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Job Title
                            </label>
                            <input
                              type="text"
                              className="input-field"
                              placeholder="Software Engineer"
                              value={exp.position || ''}
                              onChange={(e) => {
                                const newExperiences = [...experiences];
                                newExperiences[index] = { ...exp, position: e.target.value };
                                setExperiences(newExperiences);
                              }}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Company
                            </label>
                            <input
                              type="text"
                              className="input-field"
                              placeholder="Company Name"
                              value={exp.company || ''}
                              onChange={(e) => {
                                const newExperiences = [...experiences];
                                newExperiences[index] = { ...exp, company: e.target.value };
                                setExperiences(newExperiences);
                              }}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Start Date
                            </label>
                            <input
                              type="month"
                              className="input-field"
                              value={exp.start_date || ''}
                              onChange={(e) => {
                                const newExperiences = [...experiences];
                                newExperiences[index] = { ...exp, start_date: e.target.value };
                                setExperiences(newExperiences);
                              }}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              End Date
                            </label>
                            <div className="space-y-2">
                              <input
                                type="month"
                                className="input-field"
                                value={exp.current ? '' : exp.end_date || ''}
                                disabled={exp.current}
                                onChange={(e) => {
                                  const newExperiences = [...experiences];
                                  newExperiences[index] = { ...exp, end_date: e.target.value };
                                  setExperiences(newExperiences);
                                }}
                              />
                              <label className="flex items-center">
                                <input
                                  type="checkbox"
                                  className="mr-2"
                                  checked={exp.current || false}
                                  onChange={(e) => {
                                    const newExperiences = [...experiences];
                                    newExperiences[index] = { ...exp, current: e.target.checked, end_date: e.target.checked ? '' : exp.end_date };
                                    setExperiences(newExperiences);
                                  }}
                                />
                                <span className="text-sm text-gray-600">Current position</span>
                              </label>
                            </div>
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Description
                            </label>
                            <textarea
                              className="input-field"
                              rows={3}
                              placeholder="Describe your responsibilities and achievements..."
                              value={exp.description || ''}
                              onChange={(e) => {
                                const newExperiences = [...experiences];
                                newExperiences[index] = { ...exp, description: e.target.value };
                                setExperiences(newExperiences);
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-900">{exp.position || 'Position not specified'}</h4>
                            <p className="text-gray-600">{exp.company || 'Company not specified'}</p>
                          </div>
                          <span className="text-sm text-gray-500">
                            {exp.start_date && new Date(exp.start_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - {exp.current ? 'Present' : (exp.end_date && new Date(exp.end_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })) || 'Not specified'}
                          </span>
                        </div>
                        {exp.description && (
                          <p className="text-gray-700 text-sm mt-2">{exp.description}</p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                {experiences.length === 0 && (
                  <p className="text-gray-500 text-sm">No work experience added yet</p>
                )}
              </div>
            </div>

            {/* Education */}
            <div className="card p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="heading-4 text-gray-900">Education</h3>
                {isEditing && (
                  <button
                    type="button"
                    onClick={handleAddEducation}
                    className="btn-outline text-sm"
                  >
                    <PlusIcon className="w-4 h-4 mr-1" />
                    Add Education
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    {isEditing ? (
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <h4 className="text-sm font-medium text-gray-700">Education #{index + 1}</h4>
                          <button
                            type="button"
                            onClick={() => handleRemoveEducation(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              School/University
                            </label>
                            <input
                              type="text"
                              className="input-field"
                              placeholder="University Name"
                              value={edu.school || ''}
                              onChange={(e) => {
                                const newEducation = [...education];
                                newEducation[index] = { ...edu, school: e.target.value };
                                setEducation(newEducation);
                              }}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Degree
                            </label>
                            <input
                              type="text"
                              className="input-field"
                              placeholder="Bachelor's, Master's, etc."
                              value={edu.degree || ''}
                              onChange={(e) => {
                                const newEducation = [...education];
                                newEducation[index] = { ...edu, degree: e.target.value };
                                setEducation(newEducation);
                              }}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Field of Study
                            </label>
                            <input
                              type="text"
                              className="input-field"
                              placeholder="Computer Science, etc."
                              value={edu.field || ''}
                              onChange={(e) => {
                                const newEducation = [...education];
                                newEducation[index] = { ...edu, field: e.target.value };
                                setEducation(newEducation);
                              }}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Graduation Year
                            </label>
                            <input
                              type="number"
                              className="input-field"
                              placeholder="2023"
                              min="1950"
                              max="2030"
                              value={edu.end_date || ''}
                              onChange={(e) => {
                                const newEducation = [...education];
                                newEducation[index] = { ...edu, end_date: e.target.value };
                                setEducation(newEducation);
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-900">{edu.degree || 'Degree not specified'} {edu.field && `in ${edu.field}`}</h4>
                            <p className="text-gray-600">{edu.school || 'School not specified'}</p>
                          </div>
                          <span className="text-sm text-gray-500">
                            {edu.end_date || 'Year not specified'}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {education.length === 0 && (
                  <p className="text-gray-500 text-sm">No education history added yet</p>
                )}
              </div>
            </div>

            {/* Social Links */}
            <div className="card p-6 mb-8">
              <h3 className="heading-4 text-gray-900 mb-4">Social Links</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Website
                  </label>
                  {isEditing ? (
                    <div className="relative">
                      <GlobeAltIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="url"
                        className="input-field pl-9"
                        placeholder="https://yourwebsite.com"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      />
                    </div>
                  ) : profile?.website ? (
                    <div className="flex items-center space-x-2">
                      <GlobeAltIcon className="w-4 h-4 text-gray-400" />
                      <a
                        href={profile.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700"
                      >
                        {profile.website}
                      </a>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">Not provided</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    LinkedIn
                  </label>
                  {isEditing ? (
                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="url"
                        className="input-field pl-9"
                        placeholder="https://linkedin.com/in/username"
                        value={formData.linkedin_url}
                        onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                      />
                    </div>
                  ) : profile?.linkedin_url ? (
                    <div className="flex items-center space-x-2">
                      <LinkIcon className="w-4 h-4 text-gray-400" />
                      <a
                        href={profile.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700"
                      >
                        LinkedIn Profile
                      </a>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">Not provided</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    GitHub
                  </label>
                  {isEditing ? (
                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="url"
                        className="input-field pl-9"
                        placeholder="https://github.com/username"
                        value={formData.github_url}
                        onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                      />
                    </div>
                  ) : profile?.github_url ? (
                    <div className="flex items-center space-x-2">
                      <LinkIcon className="w-4 h-4 text-gray-400" />
                      <a
                        href={profile.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700"
                      >
                        GitHub Profile
                      </a>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">Not provided</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Portfolio
                  </label>
                  {isEditing ? (
                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="url"
                        className="input-field pl-9"
                        placeholder="https://portfolio.com"
                        value={formData.portfolio_url}
                        onChange={(e) => setFormData({ ...formData, portfolio_url: e.target.value })}
                      />
                    </div>
                  ) : profile?.portfolio_url ? (
                    <div className="flex items-center space-x-2">
                      <LinkIcon className="w-4 h-4 text-gray-400" />
                      <a
                        href={profile.portfolio_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700"
                      >
                        Portfolio
                      </a>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">Not provided</p>
                  )}
                </div>
              </div>
            </div>

            {/* Save Button */}
            {isEditing && (
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updateProfileMutation.isPending}
                  className="btn-primary"
                >
                  {updateProfileMutation.isPending ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            )}
          </form>

          {/* Profile Completion */}
          <div className="mt-8 card p-6 bg-gradient-to-br from-primary-50 to-purple-50 border-primary-200">
            <h3 className="heading-4 text-primary-900 mb-4">Profile Completion</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-primary-700">Basic Information</span>
                <CheckCircleIcon className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-primary-700">Skills</span>
                {skills.length > 0 ? (
                  <CheckCircleIcon className="w-5 h-5 text-green-600" />
                ) : (
                  <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600" />
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-primary-700">Professional Links</span>
                {profile?.linkedin_url || profile?.github_url || profile?.portfolio_url ? (
                  <CheckCircleIcon className="w-5 h-5 text-green-600" />
                ) : (
                  <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600" />
                )}
              </div>
            </div>
            <p className="text-xs text-primary-600 mt-4">
              Complete your profile to get better job matches and improve your application success rate.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}