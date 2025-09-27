import { useState } from 'react';
import { motion } from 'framer-motion';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  PlusIcon,
  DocumentTextIcon,
  GlobeAltIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import api from '@/lib/api';

interface JobUrlUploadProps {
  onSuccess?: () => void;
}

interface UploadResult {
  success: boolean;
  message: string;
  data?: {
    urlRecord: any;
    processingResult?: any;
    jobsFound?: number;
  };
}

export default function JobUrlUpload({ onSuccess }: JobUrlUploadProps) {
  const queryClient = useQueryClient();
  const [newJobUrl, setNewJobUrl] = useState('');
  const [bulkJobUrls, setBulkJobUrls] = useState('');
  const [showBulkUpload, setShowBulkUpload] = useState(false);
  const [uploadResults, setUploadResults] = useState<UploadResult[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  // Single URL upload mutation
  const uploadSingleJob = useMutation({
    mutationFn: async (jobUrl: string) => {
      return api.request<UploadResult>({
        method: 'POST',
        url: '/admin/jobs/bulk-urls',
        data: { 
          urls: [jobUrl], 
          processImmediately: true,
          descriptions: []
        }
      });
    },
    onSuccess: (result) => {
      // Always treat API success as success, even if no jobs found
      setUploadResults(prev => [{
        success: true,
        message: result.message || `Successfully processed 1 URL and found ${result.data?.totalJobsFound || 0} jobs`,
        data: result.data
      }, ...prev]);
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
      queryClient.invalidateQueries({ queryKey: ['admin-uploaded-jobs'] });
      setNewJobUrl('');
      onSuccess?.();
    },
    onError: (error: any) => {
      setUploadResults(prev => [{
        success: false,
        message: error.message || 'Upload failed'
      }, ...prev]);
    }
  });

  // Bulk URL upload mutation
  const uploadBulkJobs = useMutation({
    mutationFn: async (urls: string[]) => {
      return api.request<UploadResult>({
        method: 'POST',
        url: '/admin/jobs/bulk-urls',
        data: { 
          urls, 
          processImmediately: true,
          descriptions: []
        }
      });
    },
    onSuccess: (result) => {
      // Always treat API success as success, even if no jobs found
      setUploadResults(prev => [{
        success: true,
        message: result.message || `Successfully processed ${result.data?.urlsProcessed || 0} URLs and found ${result.data?.totalJobsFound || 0} jobs`,
        data: result.data
      }, ...prev]);
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
      queryClient.invalidateQueries({ queryKey: ['admin-uploaded-jobs'] });
      setBulkJobUrls('');
      setShowBulkUpload(false);
      onSuccess?.();
    },
    onError: (error: any) => {
      setUploadResults(prev => [{
        success: false,
        message: error.message || 'Bulk upload failed'
      }, ...prev]);
    }
  });

  const handleSingleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJobUrl.trim()) return;
    
    setIsUploading(true);
    try {
      await uploadSingleJob.mutateAsync(newJobUrl);
    } finally {
      setIsUploading(false);
    }
  };

  const handleBulkUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const urls = bulkJobUrls
      .split('\n')
      .map(url => url.trim())
      .filter(url => url && url.startsWith('http'));
    
    if (urls.length === 0) return;
    
    setIsUploading(true);
    try {
      await uploadBulkJobs.mutateAsync(urls);
    } finally {
      setIsUploading(false);
    }
  };

  const clearResults = () => {
    setUploadResults([]);
  };

  const getStatusIcon = (success: boolean) => {
    if (success) return CheckCircleIcon;
    return ExclamationTriangleIcon;
  };

  const getStatusColor = (success: boolean) => {
    if (success) return 'text-green-600 bg-green-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="space-y-6">
      {/* Upload Results */}
      {uploadResults.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-4 bg-gray-50"
        >
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-gray-900">Upload Results</h4>
            <button
              onClick={clearResults}
              className="text-gray-400 hover:text-gray-600"
            >
              <XMarkIcon className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {uploadResults.slice(0, 5).map((result, index) => {
              const StatusIcon = getStatusIcon(result.success);
              return (
                <div key={index} className="flex items-center space-x-2 text-sm">
                  <StatusIcon className={`w-4 h-4 ${result.success ? 'text-green-500' : 'text-red-500'}`} />
                  <span className={getStatusColor(result.success)}>
                    {result.success ? 'Success' : 'Failed'}
                  </span>
                  <span className="text-gray-600 truncate">{result.message}</span>
                  {result.data?.jobsFound && (
                    <span className="text-blue-600 font-medium">
                      ({result.data.jobsFound} jobs)
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Single URL Upload */}
      <div className="card p-6">
        <h3 className="heading-4 text-gray-900 mb-4 flex items-center">
          <PlusIcon className="w-5 h-5 mr-2" />
          Upload Job URL
        </h3>
        
        <form onSubmit={handleSingleUpload} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job URL
            </label>
            <input
              type="url"
              value={newJobUrl}
              onChange={(e) => setNewJobUrl(e.target.value)}
              placeholder="https://automattic.com/jobs/ or https://company.com/careers"
              className="input-field w-full"
              required
              disabled={isUploading}
            />
            <p className="mt-1 text-xs text-gray-500">
              Enter a company career page URL that contains multiple job listings
            </p>
          </div>
          
          <button
            type="submit"
            disabled={isUploading || !newJobUrl.trim()}
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            {isUploading ? (
              <>
                <ClockIcon className="w-4 h-4 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <PlusIcon className="w-4 h-4" />
                <span>Upload & Scrape Jobs</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Bulk Upload */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="heading-4 text-gray-900 flex items-center">
            <DocumentTextIcon className="w-5 h-5 mr-2" />
            Bulk Upload
          </h3>
          <button
            onClick={() => setShowBulkUpload(!showBulkUpload)}
            className="btn-outline text-sm"
          >
            {showBulkUpload ? 'Hide' : 'Show'} Bulk Upload
          </button>
        </div>

        {showBulkUpload && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Multiple URLs (one per line)
              </label>
              <textarea
                value={bulkJobUrls}
                onChange={(e) => setBulkJobUrls(e.target.value)}
                placeholder={`https://automattic.com/jobs/
https://stripe.com/jobs/
https://shopify.com/careers/
https://airbnb.com/careers/`}
                className="input-field w-full"
                rows={6}
                disabled={isUploading}
              />
              <p className="mt-1 text-xs text-gray-500">
                Enter one URL per line. Each URL should be a company career page with multiple job listings.
              </p>
            </div>
            
            <button
              onClick={handleBulkUpload}
              disabled={isUploading || !bulkJobUrls.trim()}
              className="btn-primary w-full flex items-center justify-center space-x-2"
            >
              {isUploading ? (
                <>
                  <ClockIcon className="w-4 h-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <GlobeAltIcon className="w-4 h-4" />
                  <span>Upload All URLs</span>
                </>
              )}
            </button>
          </motion.div>
        )}
      </div>

      {/* Help Section */}
      <div className="card p-6 bg-blue-50">
        <h4 className="font-medium text-blue-900 mb-2">Supported Job Sources</h4>
        <div className="text-sm text-blue-800 space-y-1">
          <p>• Company career pages (e.g., automattic.com/jobs/)</p>
          <p>• Job board company pages</p>
          <p>• Greenhouse-powered career pages</p>
          <p>• Ashby-powered job boards</p>
          <p>• Generic job listing pages</p>
        </div>
        <p className="text-xs text-blue-600 mt-2">
          The system will automatically detect and scrape all job listings from the provided URLs.
        </p>
      </div>
    </div>
  );
}
