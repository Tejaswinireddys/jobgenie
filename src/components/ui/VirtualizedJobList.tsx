import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import EnhancedJobCard from '../jobs/EnhancedJobCard';
import EmptyState from './EmptyState';
import {
  ArrowPathIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';

interface Job {
  id: string;
  title: string;
  company_name: string;
  location: string;
  description: string;
  job_type: string;
  experience_level?: string;
  min_salary?: number;
  max_salary?: number;
  salary_currency?: string;
  is_remote?: boolean;
  posted_at: string;
  source_url?: string;
  skills?: string;
  benefits?: string;
  requirements?: string;
  is_featured?: boolean;
}

interface VirtualizedJobListProps {
  jobs: Job[];
  loading: boolean;
  hasMore: boolean;
  error?: string | null;
  searchTerm?: string;
  onLoadMore: () => void;
  onApply: (job: Job, mode: 'ai' | 'manual') => void;
  onSave?: (jobId: string) => void;
  onShare?: (job: Job) => void;
  onViewDetails?: (job: Job) => void;
  onRetry?: () => void;
  onAction?: (actionType: string) => void;
  appliedJobs?: Set<string>;
  savedJobs?: Set<string>;
  className?: string;
}

export default function VirtualizedJobList({
  jobs,
  loading,
  hasMore,
  error,
  searchTerm,
  onLoadMore,
  onApply,
  onSave,
  onShare,
  onViewDetails,
  onRetry,
  onAction,
  appliedJobs = new Set(),
  savedJobs = new Set(),
  className = '',
}: VirtualizedJobListProps) {
  const observerTarget = useRef<HTMLDivElement>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        if (target.isIntersecting && hasMore && !loading && !isLoadingMore && !error) {
          handleLoadMore();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '100px',
      }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [hasMore, loading, isLoadingMore, error]);

  const handleLoadMore = useCallback(async () => {
    if (isLoadingMore || !hasMore || loading) return;
    
    setIsLoadingMore(true);
    try {
      await onLoadMore();
      setRetryCount(0); // Reset retry count on successful load
    } catch (error) {
      console.error('Error loading more jobs:', error);
      setRetryCount(prev => prev + 1);
    } finally {
      setIsLoadingMore(false);
    }
  }, [isLoadingMore, hasMore, loading, onLoadMore]);

  const handleRetry = useCallback(() => {
    if (onRetry) {
      onRetry();
    } else {
      handleLoadMore();
    }
  }, [onRetry, handleLoadMore]);

  // Loading skeleton component
  const JobSkeleton = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="flex space-x-2 mb-3">
            <div className="h-4 bg-gray-200 rounded w-24"></div>
            <div className="h-4 bg-gray-200 rounded w-32"></div>
            <div className="h-4 bg-gray-200 rounded w-20"></div>
          </div>
        </div>
        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex space-x-2">
          <div className="h-10 bg-gray-200 rounded-lg w-32"></div>
          <div className="h-10 bg-gray-200 rounded-lg w-24"></div>
        </div>
        <div className="h-4 bg-gray-200 rounded w-20"></div>
      </div>
    </div>
  );

  // Error component
  const ErrorComponent = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-red-50 border border-red-200 rounded-xl p-6 text-center"
    >
      <ExclamationTriangleIcon className="w-12 h-12 text-red-600 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-red-900 mb-2">
        {retryCount > 2 ? 'Multiple Loading Errors' : 'Failed to Load Jobs'}
      </h3>
      <p className="text-red-700 mb-4">
        {retryCount > 2 
          ? 'We\'re experiencing issues loading jobs. Please try again later or contact support.'
          : error || 'There was an error loading more jobs. Please try again.'
        }
      </p>
      <div className="flex justify-center space-x-3">
        <button
          onClick={handleRetry}
          className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          <ArrowPathIcon className="w-4 h-4" />
          <span>Try Again</span>
        </button>
        {retryCount > 2 && (
          <button
            onClick={() => onAction?.('contact')}
            className="px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-100 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Contact Support
          </button>
        )}
      </div>
    </motion.div>
  );

  // Loading more indicator
  const LoadingMoreIndicator = () => (
    <div className="flex justify-center py-8">
      <div className="flex items-center space-x-3 text-gray-600">
        <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <span className="font-medium">Loading more opportunities...</span>
      </div>
    </div>
  );

  // Load more button
  const LoadMoreButton = () => (
    <div className="flex justify-center py-8">
      <button
        onClick={handleLoadMore}
        disabled={isLoadingMore}
        className="flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        {isLoadingMore ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Loading...</span>
          </>
        ) : (
          <>
            <span>Load More Jobs</span>
            <span className="text-sm opacity-75">({jobs.length} shown)</span>
          </>
        )}
      </button>
    </div>
  );

  // Main render
  if (error && jobs.length === 0) {
    return (
      <div className={className}>
        <ErrorComponent />
      </div>
    );
  }

  if (loading && jobs.length === 0) {
    return (
      <div className={`space-y-6 ${className}`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <JobSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className={className}>
        <EmptyState
          type={searchTerm ? 'noSearchResults' : 'noJobs'}
          searchTerm={searchTerm}
          onAction={onAction || (() => {})}
        />
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Job List */}
      <div className="space-y-6">
        {jobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <EnhancedJobCard
              job={job}
              onApply={onApply}
              onSave={onSave}
              onShare={onShare}
              onViewDetails={onViewDetails}
              hasApplied={appliedJobs.has(job.id)}
              isSaved={savedJobs.has(job.id)}
            />
          </motion.div>
        ))}
      </div>

      {/* Loading States */}
      {error && jobs.length > 0 && <ErrorComponent />}
      
      {!error && isLoadingMore && <LoadingMoreIndicator />}
      
      {!error && hasMore && !isLoadingMore && <LoadMoreButton />}
      
      {/* Intersection Observer Target */}
      <div ref={observerTarget} className="h-4" />

      {/* End of Results Message */}
      {!hasMore && !loading && jobs.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-8 border-t border-gray-200"
        >
          <div className="inline-flex items-center space-x-2 text-gray-600">
            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            <span className="text-sm font-medium">
              You've viewed all {jobs.length} available jobs
            </span>
            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Try adjusting your search filters to discover more opportunities
          </p>
        </motion.div>
      )}
    </div>
  );
}