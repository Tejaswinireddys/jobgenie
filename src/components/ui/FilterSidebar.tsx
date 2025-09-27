import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FunnelIcon,
  XMarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
} from '@heroicons/react/24/outline';

interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterSectionProps {
  title: string;
  options: FilterOption[];
  selected: string[];
  onChange: (values: string[]) => void;
  multiple?: boolean;
  searchable?: boolean;
  collapsible?: boolean;
  defaultOpen?: boolean;
}

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: {
    job_type: string[];
    experience_level: string[];
    remote_type: string[];
    salary_min: string;
    salary_max: string;
    location: string;
    company_size: string[];
    posted_within: string;
  };
  onFilterChange: (filterType: string, value: any) => void;
  onClearAll: () => void;
  className?: string;
}

const FilterSection: React.FC<FilterSectionProps> = ({
  title,
  options,
  selected,
  onChange,
  multiple = true,
  searchable = false,
  collapsible = true,
  defaultOpen = true,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOptions = searchable
    ? options.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  const handleOptionChange = (optionValue: string) => {
    if (multiple) {
      const newSelected = selected.includes(optionValue)
        ? selected.filter(v => v !== optionValue)
        : [...selected, optionValue];
      onChange(newSelected);
    } else {
      onChange([optionValue]);
    }
  };

  return (
    <div className="border-b border-gray-100 last:border-b-0">
      {collapsible ? (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between py-4 text-left hover:bg-gray-50 transition-colors focus:outline-none focus:bg-gray-50"
          aria-expanded={isOpen}
          aria-controls={`filter-section-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
          <div className="flex items-center space-x-2">
            {selected.length > 0 && (
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                {selected.length}
              </span>
            )}
            {isOpen ? (
              <ChevronUpIcon className="w-4 h-4 text-gray-500" />
            ) : (
              <ChevronDownIcon className="w-4 h-4 text-gray-500" />
            )}
          </div>
        </button>
      ) : (
        <div className="py-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">{title}</h3>
        </div>
      )}

      <AnimatePresence>
        {(isOpen || !collapsible) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
            id={`filter-section-${title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="pb-4">
              {searchable && (
                <div className="relative mb-3">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder={`Search ${title.toLowerCase()}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    aria-label={`Search ${title}`}
                  />
                </div>
              )}

              <div className="space-y-2 max-h-48 overflow-y-auto">
                {filteredOptions.map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center justify-between cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition-colors group"
                  >
                    <div className="flex items-center flex-1 min-w-0">
                      <input
                        type={multiple ? 'checkbox' : 'radio'}
                        name={multiple ? undefined : `filter-${title}`}
                        checked={selected.includes(option.value)}
                        onChange={() => handleOptionChange(option.value)}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                        aria-describedby={option.count ? `${option.value}-count` : undefined}
                      />
                      <span className="ml-3 text-sm text-gray-700 truncate group-hover:text-gray-900">
                        {option.label}
                      </span>
                    </div>
                    {option.count !== undefined && (
                      <span
                        id={`${option.value}-count`}
                        className="text-xs text-gray-500 ml-2 font-medium"
                      >
                        {option.count.toLocaleString()}
                      </span>
                    )}
                  </label>
                ))}
                {filteredOptions.length === 0 && searchTerm && (
                  <p className="text-sm text-gray-500 text-center py-4">
                    No {title.toLowerCase()} found matching "{searchTerm}"
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FilterSidebar({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onClearAll,
  className = '',
}: FilterSidebarProps) {
  // Filter options data
  const filterOptions = {
    job_type: [
      { value: 'full-time', label: 'Full-time', count: 1234 },
      { value: 'part-time', label: 'Part-time', count: 567 },
      { value: 'contract', label: 'Contract', count: 890 },
      { value: 'internship', label: 'Internship', count: 234 },
      { value: 'freelance', label: 'Freelance', count: 156 },
    ],
    experience_level: [
      { value: 'entry', label: 'Entry Level (0-2 years)', count: 456 },
      { value: 'mid', label: 'Mid Level (3-5 years)', count: 789 },
      { value: 'senior', label: 'Senior Level (6+ years)', count: 345 },
      { value: 'executive', label: 'Executive/Director', count: 123 },
    ],
    remote_type: [
      { value: 'remote', label: 'Fully Remote', count: 567 },
      { value: 'hybrid', label: 'Hybrid', count: 234 },
      { value: 'onsite', label: 'On-site', count: 890 },
    ],
    company_size: [
      { value: 'startup', label: 'Startup (1-50)', count: 234 },
      { value: 'small', label: 'Small (51-200)', count: 345 },
      { value: 'medium', label: 'Medium (201-1000)', count: 456 },
      { value: 'large', label: 'Large (1000+)', count: 567 },
    ],
    posted_within: [
      { value: '1', label: 'Last 24 hours', count: 45 },
      { value: '3', label: 'Last 3 days', count: 123 },
      { value: '7', label: 'Last week', count: 234 },
      { value: '30', label: 'Last month', count: 567 },
    ],
  };

  const totalActiveFilters = Object.values(filters).reduce((count, value) => {
    if (Array.isArray(value)) {
      return count + value.length;
    }
    return count + (value ? 1 : 0);
  }, 0);

  // Handle salary range changes
  const handleSalaryChange = (type: 'min' | 'max', value: string) => {
    onFilterChange(`salary_${type}`, value);
  };

  // Handle location change
  const handleLocationChange = (value: string) => {
    onFilterChange('location', value);
  };

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            className={`fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-xl border-r border-gray-200 overflow-y-auto lg:relative lg:z-0 lg:shadow-none ${className}`}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <FunnelIcon className="w-5 h-5 text-gray-700" />
                  <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                  {totalActiveFilters > 0 && (
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                      {totalActiveFilters}
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={onClearAll}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
                    disabled={totalActiveFilters === 0}
                  >
                    Clear All
                  </button>
                  <button
                    onClick={onClose}
                    className="p-1 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded lg:hidden"
                    aria-label="Close filters"
                  >
                    <XMarkIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Quick Filters */}
              <div className="flex flex-wrap gap-2">
                <button className="flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full hover:bg-blue-200 transition-colors">
                  <span>Remote</span>
                </button>
                <button className="flex items-center space-x-1 px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full hover:bg-green-200 transition-colors">
                  <span>Full-time</span>
                </button>
                <button className="flex items-center space-x-1 px-3 py-1 bg-purple-100 text-purple-800 text-xs rounded-full hover:bg-purple-200 transition-colors">
                  <span>Senior</span>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-0">
              {/* Location */}
              <div className="border-b border-gray-100 pb-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Location</h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="City, state, or country..."
                    value={filters.location}
                    onChange={(e) => handleLocationChange(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    aria-label="Location filter"
                  />
                </div>
              </div>

              {/* Job Type */}
              <FilterSection
                title="Job Type"
                options={filterOptions.job_type}
                selected={filters.job_type}
                onChange={(values) => onFilterChange('job_type', values)}
                searchable
              />

              {/* Experience Level */}
              <FilterSection
                title="Experience Level"
                options={filterOptions.experience_level}
                selected={filters.experience_level}
                onChange={(values) => onFilterChange('experience_level', values)}
              />

              {/* Work Arrangement */}
              <FilterSection
                title="Work Arrangement"
                options={filterOptions.remote_type}
                selected={filters.remote_type}
                onChange={(values) => onFilterChange('remote_type', values)}
              />

              {/* Salary Range */}
              <div className="border-b border-gray-100 pb-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Salary Range</h3>
                <div className="space-y-3">
                  <div>
                    <label htmlFor="salary-min" className="block text-xs text-gray-600 mb-1">
                      Minimum ($)
                    </label>
                    <input
                      id="salary-min"
                      type="number"
                      placeholder="40,000"
                      min="0"
                      step="1000"
                      value={filters.salary_min}
                      onChange={(e) => handleSalaryChange('min', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="salary-max" className="block text-xs text-gray-600 mb-1">
                      Maximum ($)
                    </label>
                    <input
                      id="salary-max"
                      type="number"
                      placeholder="120,000"
                      min="0"
                      step="1000"
                      value={filters.salary_max}
                      onChange={(e) => handleSalaryChange('max', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Company Size */}
              <FilterSection
                title="Company Size"
                options={filterOptions.company_size}
                selected={filters.company_size}
                onChange={(values) => onFilterChange('company_size', values)}
              />

              {/* Posted Within */}
              <FilterSection
                title="Posted Within"
                options={filterOptions.posted_within}
                selected={[filters.posted_within].filter(Boolean)}
                onChange={(values) => onFilterChange('posted_within', values[0] || '')}
                multiple={false}
                collapsible={false}
              />
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
              <div className="flex space-x-3">
                <button
                  onClick={onClearAll}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                >
                  Clear All
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}