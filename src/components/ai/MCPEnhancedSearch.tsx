/**
 * MCP-Enhanced Job Search Component
 * 
 * Provides intelligent job search with AI suggestions and contextual recommendations
 */

import React, { useState, useEffect } from 'react';
import { Search, Sparkles, MapPin, Building, Lightbulb, Loader } from 'lucide-react';
import { mcpApiClient, IntelligentSearchResponse } from '../../lib/mcpApi';

interface Job {
  id: string;
  title: string;
  company_name: string;
  location: string;
  is_remote: boolean;
  salary_currency?: string;
  min_salary?: number;
  max_salary?: number;
  posted_date: string;
  source_url: string;
  description?: string;
  skills_required?: string[];
}

export const MCPEnhancedSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<IntelligentSearchResponse | null>(null);
  const [mcpEnabled, setMcpEnabled] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check MCP status on component mount
  useEffect(() => {
    checkMCPStatus();
  }, []);

  const checkMCPStatus = async () => {
    try {
      const status = await mcpApiClient.checkStatus();
      setMcpEnabled(status.data.enabled && status.data.features.intelligentSearch);
    } catch (error) {
      console.warn('MCP status check failed:', error);
      setMcpEnabled(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setError(null);

    try {
      const results = await mcpApiClient.intelligentSearch({
        query: query.trim(),
        location: location.trim() || undefined,
        preferences: {}
      });

      setSearchResults(results);
    } catch (error: any) {
      console.error('Search failed:', error);
      setError(error.response?.data?.message || 'Search failed. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const formatSalary = (job: Job) => {
    if (job.min_salary && job.max_salary && job.salary_currency) {
      return `${job.salary_currency} ${job.min_salary.toLocaleString()} - ${job.max_salary.toLocaleString()}`;
    }
    return null;
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return 'Recently';
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-bold text-gray-900">AI-Enhanced Job Search</h1>
        </div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Get intelligent job recommendations powered by AI and your personal job search context
        </p>
        
        {/* MCP Status Indicator */}
        <div className="mt-4">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
            mcpEnabled 
              ? 'bg-green-100 text-green-800 border border-green-200'
              : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
          }`}>
            <div className={`w-2 h-2 rounded-full ${mcpEnabled ? 'bg-green-500' : 'bg-yellow-500'}`} />
            {mcpEnabled ? 'Enhanced AI Active' : 'Standard Search Mode'}
          </div>
        </div>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Job title, skills, or keywords..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location (optional)"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <button
            type="submit"
            disabled={isSearching || !query.trim()}
            className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {isSearching ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Searching with AI...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Search with AI
              </>
            )}
          </button>
        </div>
      </form>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Search Results */}
      {searchResults && (
        <div className="space-y-6">
          {/* AI Suggestions */}
          {mcpEnabled && searchResults.data && (
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 border border-purple-200">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                AI Suggestions
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {searchResults.data.searchSuggestions?.length > 0 && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Refined Searches</h3>
                    <div className="space-y-1">
                      {searchResults.data.searchSuggestions.slice(0, 3).map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => setQuery(suggestion)}
                          className="block w-full text-left text-sm text-purple-700 hover:text-purple-900 bg-white px-3 py-2 rounded border hover:border-purple-300 transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.data.recommendedCompanies?.length > 0 && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2 flex items-center gap-1">
                      <Building className="w-4 h-4" />
                      Companies
                    </h3>
                    <div className="space-y-1">
                      {searchResults.data.recommendedCompanies.slice(0, 3).map((company, index) => (
                        <div key={index} className="text-sm text-gray-700 bg-white px-3 py-2 rounded border">
                          {company}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.data.relatedJobTitles?.length > 0 && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Related Roles</h3>
                    <div className="space-y-1">
                      {searchResults.data.relatedJobTitles.slice(0, 3).map((title, index) => (
                        <button
                          key={index}
                          onClick={() => setQuery(title)}
                          className="block w-full text-left text-sm text-blue-700 hover:text-blue-900 bg-white px-3 py-2 rounded border hover:border-blue-300 transition-colors"
                        >
                          {title}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.data.searchTips?.length > 0 && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2 flex items-center gap-1">
                      <Lightbulb className="w-4 h-4" />
                      Tips
                    </h3>
                    <div className="space-y-1">
                      {searchResults.data.searchTips.slice(0, 3).map((tip, index) => (
                        <div key={index} className="text-sm text-gray-600 bg-white px-3 py-2 rounded border">
                          {tip}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* AI Provider Info */}
              <div className="mt-4 pt-4 border-t border-purple-200">
                <p className="text-sm text-gray-600">
                  Powered by {searchResults.insights.provider} • 
                  Confidence: {searchResults.insights.confidence}
                  {searchResults.insights.processingTime && (
                    <> • {searchResults.insights.processingTime}ms</>
                  )}
                </p>
              </div>
            </div>
          )}

          {/* Job Results */}
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Search className="w-5 h-5" />
              Job Results ({searchResults.jobs?.length || 0} found)
            </h2>

            <div className="space-y-4">
              {searchResults.jobs?.map((job: Job) => (
                <div key={job.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{job.title}</h3>
                      <p className="text-gray-600 flex items-center gap-2">
                        <Building className="w-4 h-4" />
                        {job.company_name}
                      </p>
                    </div>
                    <div className="text-right text-sm text-gray-500">
                      <p>Posted {formatDate(job.posted_date)}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                      {job.is_remote && <span className="text-green-600 ml-1">(Remote)</span>}
                    </div>
                    
                    {formatSalary(job) && (
                      <div className="font-medium text-green-600">
                        {formatSalary(job)}
                      </div>
                    )}
                  </div>

                  {job.skills_required && job.skills_required.length > 0 && (
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {job.skills_required.slice(0, 5).map((skill, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            {skill}
                          </span>
                        ))}
                        {job.skills_required.length > 5 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            +{job.skills_required.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <a
                      href={`/job/${job.id}`}
                      className="text-purple-600 hover:text-purple-800 font-medium"
                    >
                      View Details →
                    </a>
                    
                    {job.source_url && (
                      <a
                        href={job.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition-colors"
                      >
                        Apply Now
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {(!searchResults.jobs || searchResults.jobs.length === 0) && (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-600">Try adjusting your search terms or location</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MCPEnhancedSearch;