'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';

interface FilterConfig {
  name: string;
  label: string;
  type: 'checkbox' | 'radio' | 'select';
  options: Array<{ value: string; label: string }>;
}

interface SearchAndFilterBarProps {
  searchPlaceholder: string;
  onSearchChange: (value: string) => void;
  filters: FilterConfig[];
  onFilterChange: (filters: Record<string, any>) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  searchValue?: string;
}

export default function SearchAndFilterBar({
  searchPlaceholder,
  onSearchChange,
  filters,
  onFilterChange,
  hasActiveFilters,
  onClearFilters,
  searchValue = ''
}: SearchAndFilterBarProps) {
  const { t } = useTranslation();
  const [showFilters, setShowFilters] = useState(false);
  const [localFilters, setLocalFilters] = useState<Record<string, any>>({});

  const handleFilterToggle = (filterName: string, value: string, checked: boolean) => {
    const newFilters = { ...localFilters };
    
    if (checked) {
      if (Array.isArray(newFilters[filterName])) {
        newFilters[filterName] = [...newFilters[filterName], value];
      } else {
        newFilters[filterName] = [value];
      }
    } else {
      if (Array.isArray(newFilters[filterName])) {
        newFilters[filterName] = newFilters[filterName].filter((v: string) => v !== value);
        if (newFilters[filterName].length === 0) {
          delete newFilters[filterName];
        }
      }
    }
    
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleRadioChange = (filterName: string, value: string) => {
    const newFilters = { ...localFilters, [filterName]: value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const activeFilterCount = Object.keys(localFilters).length + (searchValue ? 1 : 0);

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 mb-8" data-testid="search-filter-bar">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="flex-1">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 font-format-grotesk"
              data-testid="search-input"
            />
          </div>
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-3 rounded-lg font-format-grotesk-fett transition-colors ${
            showFilters 
              ? 'bg-green-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          data-testid="filter-toggle-button"
        >
          <FunnelIcon className="h-5 w-5" />
          {t('common.filters', 'Filters')}
          {activeFilterCount > 0 && (
            <span className="bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            onClick={() => {
              setLocalFilters({});
              onClearFilters();
            }}
            className="px-4 py-3 text-gray-600 hover:text-gray-800 font-format-grotesk transition-colors"
          >
            {t('common.clearFilters', 'Clear Filters')}
          </button>
        )}
      </div>

      {/* Advanced Filters */}
      {showFilters && filters.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filters.map((filter) => (
              <div key={filter.name} data-testid={`${filter.name}-filter-group`}>
                <h3 className="text-sm font-format-grotesk-fett text-gray-900 mb-3">
                  {filter.label}
                </h3>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {filter.options.map((option) => (
                    <label key={option.value} className="flex items-center">
                      <input
                        type={filter.type}
                        name={filter.name}
                        value={option.value}
                        checked={
                          filter.type === 'radio'
                            ? localFilters[filter.name] === option.value
                            : Array.isArray(localFilters[filter.name]) && localFilters[filter.name].includes(option.value)
                        }
                        onChange={(e) => {
                          if (filter.type === 'radio') {
                            handleRadioChange(filter.name, option.value);
                          } else {
                            handleFilterToggle(filter.name, option.value, e.target.checked);
                          }
                        }}
                        className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                        data-testid={`${filter.name}-${option.value}-checkbox`}
                      />
                      <span className="ml-2 text-sm font-format-grotesk text-gray-700">
                        {option.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
