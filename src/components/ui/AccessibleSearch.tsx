import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  MapPinIcon,
  ClockIcon,
  BuildingOfficeIcon,
  ChevronDownIcon,
  StarIcon,
} from '@heroicons/react/24/outline';

interface SearchSuggestion {
  id: string;
  type: 'job' | 'company' | 'location' | 'recent';
  title: string;
  subtitle?: string;
  icon?: React.ComponentType<any>;
}

interface AccessibleSearchProps {
  searchTerm: string;
  locationTerm: string;
  onSearchChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onSearch: () => void;
  onClear: () => void;
  isSearching?: boolean;
  suggestions?: SearchSuggestion[];
  recentSearches?: string[];
  className?: string;
}

export default function AccessibleSearch({
  searchTerm,
  locationTerm,
  onSearchChange,
  onLocationChange,
  onSearch,
  onClear,
  isSearching = false,
  suggestions = [],
  recentSearches = [],
  className = '',
}: AccessibleSearchProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [focusedSuggestion, setFocusedSuggestion] = useState(-1);
  const [activeInput, setActiveInput] = useState<'search' | 'location' | null>(null);
  
  const searchInputRef = useRef<HTMLInputElement>(null);
  const locationInputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Keyboard navigation for suggestions
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!showSuggestions) return;

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          setFocusedSuggestion(prev => 
            prev < suggestions.length - 1 ? prev + 1 : prev
          );
          break;
        case 'ArrowUp':
          event.preventDefault();
          setFocusedSuggestion(prev => prev > 0 ? prev - 1 : -1);
          break;
        case 'Enter':
          event.preventDefault();
          if (focusedSuggestion >= 0) {
            handleSuggestionSelect(suggestions[focusedSuggestion]);
          } else {
            onSearch();
          }
          break;
        case 'Escape':
          setShowSuggestions(false);
          setFocusedSuggestion(-1);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showSuggestions, focusedSuggestion, suggestions]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        !searchInputRef.current?.contains(event.target as Node) &&
        !locationInputRef.current?.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
        setFocusedSuggestion(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSuggestionSelect = (suggestion: SearchSuggestion) => {
    if (suggestion.type === 'location') {
      onLocationChange(suggestion.title);
      locationInputRef.current?.focus();
    } else {
      onSearchChange(suggestion.title);
      searchInputRef.current?.focus();
    }
    setShowSuggestions(false);
    setFocusedSuggestion(-1);
  };

  const handleSearchInputChange = (value: string) => {
    onSearchChange(value);
    setActiveInput('search');
    setShowSuggestions(value.length > 0 || suggestions.length > 0);
    setFocusedSuggestion(-1);
  };

  const handleLocationInputChange = (value: string) => {
    onLocationChange(value);
    setActiveInput('location');
    setShowSuggestions(value.length > 0 || suggestions.length > 0);
    setFocusedSuggestion(-1);
  };

  const handleInputFocus = (inputType: 'search' | 'location') => {
    setActiveInput(inputType);
    setShowSuggestions(suggestions.length > 0 || recentSearches.length > 0);
  };

  const handleClear = () => {
    onClear();
    setShowSuggestions(false);
    setFocusedSuggestion(-1);
    searchInputRef.current?.focus();
  };

  const filteredSuggestions = suggestions.filter(suggestion => {
    if (activeInput === 'search') {
      return suggestion.type !== 'location';
    } else if (activeInput === 'location') {
      return suggestion.type === 'location';
    }
    return true;
  });

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'job': return MagnifyingGlassIcon;
      case 'company': return BuildingOfficeIcon;
      case 'location': return MapPinIcon;
      case 'recent': return ClockIcon;
      default: return MagnifyingGlassIcon;
    }
  };

  return (
    <div className={`relative ${className}`} role="search" aria-label="Job search">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1 relative">
            <label htmlFor="job-search" className="sr-only">
              Search for jobs by title, company, or keywords
            </label>
            <div className="relative">
              <MagnifyingGlassIcon 
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" 
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="job-search"
                type="text"
                placeholder="Search jobs by title, company, or keywords..."
                value={searchTerm}
                onChange={(e) => handleSearchInputChange(e.target.value)}
                onFocus={() => handleInputFocus('search')}
                onKeyPress={(e) => e.key === 'Enter' && onSearch()}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm"
                aria-describedby="search-help"
                aria-expanded={showSuggestions && activeInput === 'search'}
                aria-autocomplete="list"
                autoComplete="off"
                role="combobox"
                aria-controls={showSuggestions ? 'search-suggestions' : undefined}
              />
              {searchTerm && (
                <button
                  onClick={handleClear}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Clear search"
                >
                  <XMarkIcon className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>
            <div id="search-help" className="sr-only">
              Type keywords to search for jobs. Use arrow keys to navigate suggestions.
            </div>
          </div>

          {/* Location Input */}
          <div className="flex-1 relative">
            <label htmlFor="location-search" className="sr-only">
              Filter jobs by location
            </label>
            <div className="relative">
              <MapPinIcon 
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" 
                aria-hidden="true"
              />
              <input
                ref={locationInputRef}
                id="location-search"
                type="text"
                placeholder="City, State or Remote"
                value={locationTerm}
                onChange={(e) => handleLocationInputChange(e.target.value)}
                onFocus={() => handleInputFocus('location')}
                onKeyPress={(e) => e.key === 'Enter' && onSearch()}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm"
                aria-describedby="location-help"
                aria-expanded={showSuggestions && activeInput === 'location'}
                aria-autocomplete="list"
                autoComplete="off"
                role="combobox"
                aria-controls={showSuggestions ? 'location-suggestions' : undefined}
              />
            </div>
            <div id="location-help" className="sr-only">
              Enter a city, state, or select Remote to filter jobs by location.
            </div>
          </div>

          {/* Search Button */}
          <div>
            <button
              onClick={onSearch}
              disabled={isSearching}
              className="w-full lg:w-auto flex items-center justify-center space-x-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              aria-describedby="search-button-help"
            >
              {isSearching ? (
                <>
                  <div 
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" 
                    aria-hidden="true"
                  />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <MagnifyingGlassIcon className="w-5 h-5" aria-hidden="true" />
                  <span>Search Jobs</span>
                </>
              )}
            </button>
            <div id="search-button-help" className="sr-only">
              Click to search for jobs with the current criteria
            </div>
          </div>
        </div>

        {/* Search Tips */}
        <div className="mt-4 text-sm text-gray-600">
          <p>
            <strong>Search tips:</strong> Try &quot;software engineer&quot;, &quot;remote marketing&quot;, or company names like &quot;Google&quot;
          </p>
        </div>
      </div>

      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestions && (filteredSuggestions.length > 0 || recentSearches.length > 0) && (
          <motion.div
            ref={suggestionsRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-lg border border-gray-200 max-h-96 overflow-y-auto"
            id={activeInput === 'search' ? 'search-suggestions' : 'location-suggestions'}
            role="listbox"
            aria-label={`${activeInput} suggestions`}
          >
            {/* Recent Searches */}
            {recentSearches.length > 0 && activeInput === 'search' && (
              <div className="p-4 border-b border-gray-100">
                <h3 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
                  <ClockIcon className="w-4 h-4 mr-2" aria-hidden="true" />
                  Recent Searches
                </h3>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.slice(0, 5).map((search, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearchInputChange(search)}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Suggestions */}
            {filteredSuggestions.length > 0 && (
              <div className="p-2">
                {filteredSuggestions.map((suggestion, index) => {
                  const Icon = getSuggestionIcon(suggestion.type);
                  const isHighlighted = index === focusedSuggestion;
                  
                  return (
                    <button
                      key={suggestion.id}
                      onClick={() => handleSuggestionSelect(suggestion)}
                      onMouseEnter={() => setFocusedSuggestion(index)}
                      className={`w-full text-left p-3 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        isHighlighted 
                          ? 'bg-blue-50 text-blue-900' 
                          : 'hover:bg-gray-50 text-gray-900'
                      }`}
                      role="option"
                      aria-selected={isHighlighted}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon 
                          className={`w-5 h-5 ${
                            isHighlighted ? 'text-blue-600' : 'text-gray-400'
                          }`} 
                          aria-hidden="true"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{suggestion.title}</p>
                          {suggestion.subtitle && (
                            <p className={`text-sm truncate ${
                              isHighlighted ? 'text-blue-700' : 'text-gray-600'
                            }`}>
                              {suggestion.subtitle}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center space-x-1">
                          {suggestion.type === 'job' && (
                            <StarIcon className="w-4 h-4 text-yellow-500" aria-hidden="true" />
                          )}
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            isHighlighted 
                              ? 'bg-blue-200 text-blue-800' 
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {suggestion.type}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* No Results */}
            {filteredSuggestions.length === 0 && recentSearches.length === 0 && (
              <div className="p-4 text-center text-gray-600">
                <p className="text-sm">No suggestions available</p>
                <p className="text-xs mt-1">Start typing to see suggestions</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}